import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BookStatus } from '@prisma/client'; // استيراد الـ Enum من Prisma Client

// أنواع الاستجابة (مطابقة للـ Frontend)
interface SummaryStats {
    totalBooks: number;
    borrowedBooks: number;
    totalFines: number;
}

interface MostBorrowedBook {
    id: string; 
    title: string;
    author: string;
    count: number;
}

const FINE_PER_DAY = 10; // 10 دولارات لليوم الواحد

@Injectable()
export class StatisticsService {
    constructor(private prisma: PrismaService) {}

    private calculateFine(returnDate: Date | null): number {
        if (!returnDate) return 0;

        const today = new Date();
        const due = returnDate;
        
        // إذا كان تاريخ الاستحقاق في المستقبل، فلا توجد غرامة
        if (due.getTime() > today.getTime()) return 0;
        
        // حساب فرق الأيام
        const diffInTime = today.getTime() - due.getTime();
        const diffInDays = Math.ceil(diffInTime / (1000 * 3600 * 24));
        
        return diffInDays * FINE_PER_DAY;
    }


    async getSummaryStats(): Promise<SummaryStats> {
        // 1. إجمالي الكتب
        const totalBooks = await this.prisma.book.count();

        // 2. الكتب المستعارة
        const borrowedBooks = await this.prisma.book.count({
            where: { status: BookStatus.BORROWED },
        });

        // 3. إجمالي الغرامات (يتطلب حساب جميع الكتب المستعارة المتأخرة)
        const overdueBooks = await this.prisma.book.findMany({
            where: {
                status: BookStatus.BORROWED,
                returnDate: { lt: new Date() }, // تاريخ الاستحقاق أصغر من اليوم
            },
            select: { returnDate: true },
        });

        const totalFines = overdueBooks.reduce((acc, book) => {
            return acc + this.calculateFine(book.returnDate);
        }, 0);

        return { totalBooks, borrowedBooks, totalFines };
    }


    async getMostBorrowedBooks(): Promise<MostBorrowedBook[]> {
        // هذا الاستعلام يحسب تكرار العناوين بناءً على جميع الكتب الموجودة في قاعدة البيانات
        const mostBorrowedRaw = await this.prisma.book.groupBy({
            by: ['title', 'author'],
            _count: {
                title: true, // حساب عدد مرات تكرار كل عنوان
            },
            orderBy: {
                _count: {
                    title: 'desc',
                },
            },
            take: 5, // جلب أعلى 5
        });

        // نحتاج إلى جلب الـ ID أيضاً ليتطابق مع الـ Frontend
        // بما أننا لا نستطيع جلب الـ ID في groupBy بسهولة، سنقوم بإجراء استعلام إضافي للحصول على الـ ID لكل عنوان
        
        const topBooks: MostBorrowedBook[] = [];
        for (const item of mostBorrowedRaw) {
            const bookInstance = await this.prisma.book.findFirst({
                where: { title: item.title, author: item.author },
                select: { id: true },
            });

            if (bookInstance) {
                topBooks.push({
                    id: bookInstance.id,
                    title: item.title,
                    author: item.author,
                    count: item._count.title,
                });
            }
        }
        
        return topBooks;
    }
}