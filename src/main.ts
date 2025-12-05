import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ==========================================================
  // التعديل المطلوب لتمكين CORS
  // استخدام enableCors() بدون معاملات يفتحها لجميع الـ Origins (*)
  app.enableCors(); 
  // ==========================================================

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();