import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';
import { Tag } from './Tag.js';

@Entity('post_tags')
export class PostTag {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  post_id!: number;

  @Column()
  tag_id!: number;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('Post', 'post_tags', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;

  @ManyToOne('Tag', 'post_tags', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'tag_id' })
  tag?: Tag;
}

