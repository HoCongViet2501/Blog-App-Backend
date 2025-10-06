import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany, Generated } from 'typeorm';
import { PostTag } from './PostTag.js';

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  slug!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @OneToMany('PostTag', 'tag', {
    createForeignKeyConstraints: false,
  })
  post_tags?: PostTag[];
}

