import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { MaxLength } from 'class-validator';

@Entity('projects')
export class Projects {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column('varchar', { length: 255 })
    @MaxLength(255)
    title!: string;

    @Column('varchar', { length: 255 })
    @MaxLength(255)
    subtitle!: string;

    @Column('text')
    description!: string;

    @Column('text')
    content!: string;

    @Column('varchar', { length: 255, nullable: true })
    @MaxLength(255)
    thumbnail!: string;

    @Column('varchar', { length: 255, nullable: true })
    @MaxLength(255)
    people!: string;

    @Column('text', { array: true, nullable: true })
    tag!: string[];

    @Column('timestamp')
    startedAt!: Date;

    @Column('timestamp', { nullable: true })
    endedAt!: Date;

    @Column('timestamp')
    createdAt!: Date;

    @Column('timestamp')
    updatedAt!: Date;
}
