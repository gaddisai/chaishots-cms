import { Controller, Get, Query, Param } from '@nestjs/common';
import { CatalogService } from './catalog.service';

@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  // GET /catalog/programs
  @Get('programs')
  listPrograms(
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.catalogService.listPrograms(
      limit ? Number(limit) : 10,
      cursor,
    );
  }

  // GET /catalog/programs/:id
  @Get('programs/:id')
  getProgram(@Param('id') id: string) {
    return this.catalogService.getProgram(id);
  }

  // GET /catalog/lessons/:id
  @Get('lessons/:id')
  getLesson(@Param('id') id: string) {
    return this.catalogService.getLesson(id);
  }
}
