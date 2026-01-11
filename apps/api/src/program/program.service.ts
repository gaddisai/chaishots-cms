import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProgramStatus } from '@prisma/client';

@Injectable()
export class ProgramService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: { title: string }) {
    return this.prisma.program.create({
      data: {
        title: data.title,
        status: 'DRAFT',
      },
    });
  }
  
  
  

  findAll(filters: {
    status?: ProgramStatus;
  }) {
    return this.prisma.program.findMany({
      where: {
        status: filters.status,      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async publish(programId: string) {
    return this.prisma.program.update({
      where: { id: programId },
      data: {
        status: 'PUBLISHED',
        publishedAt: new Date(),
      },
    });
  }

  findOne(id: string) {
    return this.prisma.program.findUnique({
      where: { id },
      include: {
        terms: true,
      },
    });
  }
  
  

}
