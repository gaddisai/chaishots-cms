import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
} from '@nestjs/common';

import { ProgramService } from './program.service';
import { ProgramStatus } from '@prisma/client';

@Controller('cms/programs')
export class ProgramController {
  constructor(private readonly programService: ProgramService) {}

  @Post()
  create(@Body() body: { title: string }) {
    return this.programService.create(body);
  }

  @Get()
  findAll(
    @Query('status') status?: ProgramStatus,
  ) {
    return this.programService.findAll({ status });

  }

  @Patch(':id/publish')
publish(@Param('id') id: string) {
  return this.programService.publish(id);
}

@Get(':id')
findOne(@Param('id') id: string) {
  return this.programService.findOne(id);
}


}
