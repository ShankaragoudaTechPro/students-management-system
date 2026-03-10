import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {

  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  create(student) {
    return this.studentRepository.save(student);
  }

  findAll() {
    return this.studentRepository.find();
  }

  update(id: number, student) {
    return this.studentRepository.update(id, student);
  }

  remove(id: number) {
    return this.studentRepository.delete(id);
  }

}