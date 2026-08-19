import { Controller, Get } from '@nestjs/common';

import { PostDto } from '../dtos/responses/post.dto';
import { PostService } from '../services/post.services';

@Controller('post')
export class PostController {
    constructor(private readonly postService: PostService) {}

    @Get('list')
    getPostList(): Promise<PostDto[]> {
        return this.postService.getPostList();
    }
}
