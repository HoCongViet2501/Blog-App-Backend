import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';
import { User } from './UserEntity.js';

export type CommentStatus = 'pending' | 'approved' | 'spam' | 'deleted';

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  post_id!: number;

  @Column({ nullable: true })
  user_id?: number;

  @Column({ nullable: true })
  parent_comment_id?: number;

  @Column({ nullable: true })
  author_name?: string;

  @Column({ nullable: true })
  author_email?: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ type: 'enum', enum: ['pending', 'approved', 'spam', 'deleted'], default: 'pending' })
  status!: CommentStatus;

  @Column({ nullable: true })
  ip_address?: string;

  @Column({ nullable: true })
  user_agent?: string;

  @Column({ default: false })
  is_author_reply!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne('Post', 'comments', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;

  @ManyToOne('User', 'comments', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @ManyToOne('Comment', 'replies', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'parent_comment_id' })
  parent?: Comment;

  @OneToMany('Comment', 'parent', {
    createForeignKeyConstraints: false,
  })
  replies?: Comment[];
}

