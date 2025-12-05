// src/books/dto/borrow-book.dto.ts

import { IsNotEmpty, IsDateString, IsUUID } from 'class-validator';

export class BorrowBookDto {
  @IsUUID()
  @IsNotEmpty()
  userId: string;
  
  @IsDateString()
  @IsNotEmpty()
  returnDate: Date;
}