import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { IsOptional } from 'class-validator';

@Entity('memo')
export class Memo {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column('varchar', { length: 255 })
    title!: string;

    @Column('text')
    content!: string;

    @Column('date')
    createdAt!: Date;

    @IsOptional()
    @Column('date', { nullable: true })
    updatedAt!: Date | null;
}
