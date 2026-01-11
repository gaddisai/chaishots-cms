import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLessonDto } from './dto/create-lesson.dto';

@Injectable()
export class LessonService {
  constructor(private readonly prisma: PrismaService) {}

  async create(termId: string, dto: CreateLessonDto) {
    const term = await this.prisma.term.findUnique({
      where: { id: termId },
    });

    if (!term) {
      throw new NotFoundException('Term not found');
    }

    return this.prisma.lesson.create({
        data: {
          title: dto.title,
          content: dto.content,
          lessonNumber: dto.lessonNumber,
          termId,
        },
      });
      
      
  }
}
