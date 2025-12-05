import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { BookStatus } from '@prisma/client';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async create(createBookDto: CreateBookDto) {
    const { borrowedBy, ...rest } = createBookDto;
    return this.prisma.book.create({
      data: {
        ...rest,
        ...(borrowedBy && { borrowedBy: { connect: { id: borrowedBy } } }),
      },
    });
  }

  async findAll() {
    return this.prisma.book.findMany({
      include: {
        borrowedBy: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.book.findMany({
      where: {
        userId,
        status: BookStatus.BORROWED,
      },
    });
  }

  async findOne(id: string) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async update(id: string, updateBookDto: UpdateBookDto) {
    const { borrowedBy, ...rest } = updateBookDto;
    return this.prisma.book.update({
      where: { id },
      data: {
        ...rest,
        ...(borrowedBy && { borrowedBy: { connect: { id: borrowedBy } } }),
      },
    });
  }

  async remove(id: string) {
    return this.prisma.book.delete({ where: { id } });
  }

  async borrow(id: string, dto: BorrowBookDto) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book || book.status !== BookStatus.AVAILABLE) {
      throw new NotFoundException('Book is not available for borrowing');
    }

    return this.prisma.book.update({
      where: { id },
      data: {
        status: BookStatus.BORROWED,
        userId: dto.userId,
        borrowDate: new Date(),
        returnDate: dto.returnDate,
      },
    });
  }

  async returnBook(id: string) {
    return this.prisma.book.update({
      where: { id },
      data: {
        status: BookStatus.AVAILABLE,
        userId: null,
        borrowDate: null,
        returnDate: null,
      },
    });
  }
}