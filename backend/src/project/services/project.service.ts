import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Projects } from '../entities/project.entities';
import { ProjectDto } from '../dtos/responses/project.dto';

@Injectable()
export class ProjectService {
    constructor(
        @InjectRepository(Projects)
        private readonly projectRepository: Repository<Projects>,
    ) {}

    async getProjectList(): Promise<ProjectDto[]> {
        return this.projectRepository.find({
            order: { createdAt: 'DESC' },
            take: 10,
        });
    }
}
