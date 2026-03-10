import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {

  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  create(@Body() student) {
    return this.studentsService.create(student);
  }

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() student) {
    return this.studentsService.update(id, student);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.studentsService.remove(id);
  }

}