// src/admin/admin.controller.ts
import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateBookDto } from './dto/create-book.dto';

@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  // Users
  @Post('users')
  createUser(@Body() dto: CreateUserDto) {
    return this.adminService.createUser(dto);
  }

  @Get('users')
  getUsers() {
    return this.adminService.getUsers();
  }

  @Get('users/:id')
  getUser(@Param('id') id: string) {
    return this.adminService.getUser(id);
  }

  @Put('users/:id')
  updateUser(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.adminService.updateUser(id, dto);
  }

  @Delete('users/:id')
  deleteUser(@Param('id') id: string) {
    return this.adminService.deleteUser(id);
  }

  // Books
  @Post('books')
  createBook(@Body() dto: CreateBookDto) {
    return this.adminService.createBook(dto);
  }

  @Get('books')
  getBooks() {
    return this.adminService.getBooks();
  }

  @Get('books/:id')
  getBook(@Param('id') id: string) {
    return this.adminService.getBook(id);
  }

  @Delete('books/:id')
  deleteBook(@Param('id') id: string) {
    return this.adminService.deleteBook(id);
  }
}
