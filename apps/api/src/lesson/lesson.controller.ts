import { Controller, Post, Param, Body } from '@nestjs/common';
import { LessonService } from './lesson.service';
import { CreateLessonDto } from './dto/create-lesson.dto';

@Controller('terms/:termId/lessons')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Post()
  create(
    @Param('termId') termId: string,
    @Body() dto: CreateLessonDto,
  ) {
    return this.lessonService.create(termId, dto);
  }
}
