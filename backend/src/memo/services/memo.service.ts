import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Memo } from '../entities/memo.entities';
import { Repository } from 'typeorm';
import { MemoDto } from '../dtos/responses/memo.dto';

@Injectable()
export class MemoService {
    constructor(
        @InjectRepository(Memo)
        private readonly memoRepository: Repository<Memo>,
    ) {}

    async getMemoList(): Promise<MemoDto[]> {
        return this.memoRepository.find({
            order: { createdAt: 'DESC' },
            take: 10,
        });
    }
}
