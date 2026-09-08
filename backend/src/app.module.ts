import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseOptionsFactory } from './database/database-options.factory';
import { GithubModule } from './github/github.module';
import { MemoModule } from './memo/memo.module';
import { PostModule } from './post/post.module';
import { ProjectModule } from './project/project.module';
import { HealthModule } from './health/health.module';
@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useClass: DatabaseOptionsFactory,
        }),
        HealthModule,
        GithubModule,
        MemoModule,
        PostModule,
        ProjectModule,
    ],
})
export class AppModule {}
