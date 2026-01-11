import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTermDto } from './dto/create-term.dto';

@Injectable()
export class TermService {
  constructor(private readonly prisma: PrismaService) {}

  async create(programId: string, dto: CreateTermDto) {
    // 🔒 Safety check (avoids foreign key crash)
    const program = await this.prisma.program.findUnique({
      where: { id: programId },
    });

    if (!program) {
      throw new NotFoundException('Program not found');
    }

    return this.prisma.term.create({
      data: {
        termNumber: dto.termNumber,
        title: dto.title,
        programId: programId,
      },
    });
  }
}
