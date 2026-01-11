import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  // List programs (no status filtering – matches current schema)
  async listPrograms(limit = 10, cursor?: string) {
    const programs = await this.prisma.program.findMany({
      where: {
        terms: {
          some: {
            lessons: {
              some: {},
            },
          },
        },
      },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: {
        createdAt: 'desc',
      },
    });

    const hasNextPage = programs.length > limit;
    const data = hasNextPage ? programs.slice(0, limit) : programs;

    return {
      data,
      nextCursor: hasNextPage ? data[data.length - 1].id : null,
    };
  }

  // Get a program with terms and lessons
  async getProgram(programId: string) {
    const program = await this.prisma.program.findFirst({
      where: {
        id: programId,
      },
      include: {
        terms: {
          orderBy: { termNumber: 'asc' },
          include: {
            lessons: {
              orderBy: { lessonNumber: 'asc' },
            },
          },
        },
      },
    });

    if (!program) {
      throw new NotFoundException('Program not found');
    }

    return program;
  }

  // Get a single lesson
  async getLesson(lessonId: string) {
    const lesson = await this.prisma.lesson.findFirst({
      where: {
        id: lessonId,
      },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson not found');
    }

    return lesson;
  }
}
