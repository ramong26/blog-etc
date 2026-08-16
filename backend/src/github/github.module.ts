import { Module } from '@nestjs/common';
import { GithubController } from './controllers/github.controller';
import { GithubService } from './services/github.service';

@Module({
    providers: [GithubService],
    controllers: [GithubController],
})
export class GithubModule {}
