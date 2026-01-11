import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { HealthController } from './health.controller';
import { ProgramModule } from './program/program.module';
import { TermModule } from './term/term.module';
import { LessonModule } from './lesson/lesson.module';
import { CatalogModule } from './catalog/catalog.module';

@Module({
  imports: [
    PrismaModule,
    ProgramModule,
    TermModule,
    LessonModule,
    CatalogModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
