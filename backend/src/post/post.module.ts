import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';

import { Posts } from './entities/post.entities';
import { PostController } from './controllers/post.controller';
import { PostService } from './services/post.services';

@Module({
    imports: [TypeOrmModule.forFeature([Posts])],
    providers: [PostService],
    controllers: [PostController],
})
export class PostModule {}
