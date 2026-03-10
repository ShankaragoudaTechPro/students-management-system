import { Repository } from 'typeorm';
import { Student } from './student.entity';
export declare class StudentsService {
    private studentRepository;
    constructor(studentRepository: Repository<Student>);
    create(student: any): Promise<any>;
    findAll(): Promise<Student[]>;
    update(id: number, student: any): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
