// src/admin/admin.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateBookDto } from './dto/create-book.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  // Users
  async createUser(dto: CreateUserDto) {
    const hashed = await bcrypt.hash(dto.password, 10);
    return this.prisma.user.create({
      data: { ...dto, password: hashed },
    });
  }

  async getUsers() {
    return this.prisma.user.findMany();
  }

  async getUser(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateUser(id: string, dto: UpdateUserDto) {
    if (dto.password) dto.password = await bcrypt.hash(dto.password, 10);
    return this.prisma.user.update({
      where: { id },
      data: dto,
    });
  }

  async deleteUser(id: string) {
    return this.prisma.user.delete({ where: { id } });
  }

  // Books
  async createBook(dto: CreateBookDto) {
    return this.prisma.book.create({ data: dto });
  }

  async getBooks() {
    return this.prisma.book.findMany({ include: { borrowedBy: true } });
  }

  async getBook(id: string) {
    const book = await this.prisma.book.findUnique({ where: { id }, include: { borrowedBy: true } });
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async deleteBook(id: string) {
    return this.prisma.book.delete({ where: { id } });
  }
}
