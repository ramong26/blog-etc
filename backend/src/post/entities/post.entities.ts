import { IsOptional, MaxLength } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('posts')
export class Posts {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column('varchar', { length: 255 })
    title!: string;

    @Column('varchar', { length: 255 })
    @MaxLength(255)
    description!: string;

    @Column('text')
    content!: string;

    @Column('varchar', { length: 255 })
    @MaxLength(255)
    thumbnail!: string;

    @Column('varchar', { length: 255, nullable: true })
    @MaxLength(255)
    @IsOptional()
    category!: string | null;

    @Column('text', { array: true })
    tags!: string[];

    @Column('date')
    createdAt!: Date;

    @IsOptional()
    @Column('date', { nullable: true })
    updatedAt!: Date | null;
}
