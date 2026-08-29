import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Projects } from './entities/project.entities';
import { ProjectService } from './services/project.service';
import { ProjectController } from './controllers/project.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Projects])],
    controllers: [ProjectController],
    providers: [ProjectService],
})
export class ProjectModule {}
