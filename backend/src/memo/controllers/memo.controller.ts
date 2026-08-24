import { Controller, Get } from '@nestjs/common';
import { MemoService } from '../services/memo.service';
import { MemoDto } from '../dtos/responses/memo.dto';

@Controller('memo')
export class MemoController {
    constructor(private readonly memoService: MemoService) {}

    @Get('list')
    getMemoList(): Promise<MemoDto[]> {
        return this.memoService.getMemoList();
    }
}
