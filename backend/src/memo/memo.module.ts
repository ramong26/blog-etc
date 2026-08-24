import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MemoController } from './controllers/memo.controller';
import { Memo } from './entities/memo.entities';
import { MemoService } from './services/memo.service';

@Module({
    imports: [TypeOrmModule.forFeature([Memo])],
    controllers: [MemoController],
    providers: [MemoService],
})
export class MemoModule {}
