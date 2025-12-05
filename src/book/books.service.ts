import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async create(createBookDto: CreateBookDto) {
  const { borrowedBy, ...data } = createBookDto;

  return this.prisma.book.create({
    data: {
      ...data,
      borrowedBy: borrowedBy ? { connect: { id: borrowedBy } } : undefined,
    },
  });
}
  async findAll() {
    return this.prisma.book.findMany();
  }

 async findByUser(userId: string) {
  return this.prisma.book.findMany({
    where: {
      userId,
      status: "BORROWED",
    },
  });
 }
  async findOne(id: string) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

async update(id: string, updateBookDto: UpdateBookDto) {
  const { borrowedBy, ...data } = updateBookDto;

  return this.prisma.book.update({
    where: { id },
    data: {
      ...data,
      borrowedBy: borrowedBy ? { connect: { id: borrowedBy } } : undefined,
    },
  });
}

  async remove(id: string) {
    return this.prisma.book.delete({ where: { id } });
  }
}
