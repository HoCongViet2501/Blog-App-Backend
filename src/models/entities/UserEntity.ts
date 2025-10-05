import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Post } from './Post.js';
import { Comment } from './Comment.js';
import { Media } from './Media.js';
import { PostReaction } from './PostReaction.js';
import { PageView } from './PageView.js';
import { SearchQuery } from './SearchQuery.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  username!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password_hash!: string;

  @Column({ nullable: true })
  full_name?: string;

  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Column({ nullable: true })
  avatar_url?: string;

  @Column({ nullable: true })
  website_url?: string;

  @Column({ default: true })
  is_active!: boolean;

  @Column({ default: false })
  is_admin!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @OneToMany('Post', 'author', {
    createForeignKeyConstraints: false,
  })
  posts?: Post[];

  @OneToMany('Comment', 'user', {
    createForeignKeyConstraints: false,
  })
  comments?: Comment[];

  @OneToMany('Media', 'uploaded_by', {
    createForeignKeyConstraints: false,
  })
  media?: Media[];

  @OneToMany('PostReaction', 'user', {
    createForeignKeyConstraints: false,
  })
  reactions?: PostReaction[];

  @OneToMany('PageView', 'user', {
    createForeignKeyConstraints: false,
  })
  page_views?: PageView[];

  @OneToMany('SearchQuery', 'user', {
    createForeignKeyConstraints: false,
  })
  search_queries?: SearchQuery[];
}
