import { Controller, Post, Param, Body } from '@nestjs/common';
import { TermService } from './term.service';
import { CreateTermDto } from './dto/create-term.dto';

@Controller('programs/:programId/terms')
export class TermController {
  constructor(private readonly termService: TermService) {}

  @Post()
  create(
    @Param('programId') programId: string,
    @Body() dto: CreateTermDto,
  ) {
    return this.termService.create(programId, dto);
  }
}
