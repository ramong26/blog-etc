import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseOptionsFactory } from './database/database-options.factory';
import { GithubModule } from './github/github.module';
import { PostModule } from './post/post.module';
@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useClass: DatabaseOptionsFactory,
        }),
        GithubModule,
        PostModule,
    ],
})
export class AppModule {}
