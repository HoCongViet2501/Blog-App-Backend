import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';
import { User } from './UserEntity.js';

export type ReactionType = 'like' | 'love' | 'insightful';

@Entity('post_reactions')
export class PostReaction {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  post_id!: number;

  @Column({ nullable: true })
  user_id?: number;

  @Column({ type: 'enum', enum: ['like', 'love', 'insightful'], default: 'like' })
  reaction_type!: ReactionType;

  @Column({ nullable: true })
  ip_address?: string;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('Post', 'reactions', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;

  @ManyToOne('User', 'reactions', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'user_id' })
  user?: User;
}

