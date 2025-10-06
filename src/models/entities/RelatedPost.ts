import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';

@Entity('related_posts')
export class RelatedPost {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  post_id!: number;

  @Column()
  related_post_id!: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  relevance_score!: number;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('Post', 'related_posts', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;

  @ManyToOne(() => Post, {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'related_post_id' })
  related_post?: Post;
}

