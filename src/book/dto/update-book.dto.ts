export class UpdateBookDto {
  title?: string;
  author?: string;
  status?: 'AVAILABLE' | 'BORROWED';
  borrowedBy?: string; // userId
  borrowDate?: Date;
  returnDate?: Date;
}