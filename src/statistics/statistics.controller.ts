import { Controller, Get } from '@nestjs/common';
import { StatisticsService } from './statistics.service';

@Controller('stats')
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get('summary')
 async getSummaryStats(): Promise<any> {
    // Mapped {/stats/summary, GET}
    return this.statisticsService.getSummaryStats();
  }

@Get('most-borrowed')
async getMostBorrowedBooks(): Promise<any> {
  // Mapped {/stats/most-borrowed, GET}
  return this.statisticsService.getMostBorrowedBooks();
}
}