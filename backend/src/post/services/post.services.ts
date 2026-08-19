import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';

import { PostDto } from '../dtos/responses/post.dto';
import { Posts } from '../entities/post.entities';

@Injectable()
export class PostService {
    constructor(
        @InjectRepository(Posts)
        private readonly postRepository: Repository<Posts>,
    ) {}

    async getPostList(): Promise<PostDto[]> {
        return this.postRepository.find({
            order: { createdAt: 'DESC' },
            take: 10,
        });
    }
}
