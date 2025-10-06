import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, Generated } from 'typeorm';
import { Post } from './Post.js';
import { Comment } from './Comment.js';
import { Media } from './Media.js';
import { PostReaction } from './PostReaction.js';
import { PageView } from './PageView.js';
import { SearchQuery } from './SearchQuery.js';
import { Exclude, Expose } from 'class-transformer';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  @Expose()
  @Generated('increment')
  id!: number;

  @Column({ nullable: true })
  @Expose()
  username!: string;

  @Column({ unique: true, nullable: true })
  @Expose()
  email!: string;

  @Column({nullable: true})
  @Exclude()
  password_hash!: string;

  @Column({ nullable: true })
  @Expose()
  full_name?: string;

  @Column({ type: 'text', nullable: true })
  @Expose()
  bio?: string;

  @Column({ nullable: true })
  @Expose()
  avatar_url?: string;

  @Column({ nullable: true })
  @Expose()
  website_url?: string;

  @Column({ default: true })
  @Expose()
  is_active!: boolean;

  @Column({ default: false })
  @Expose()
  is_admin!: boolean;

  @CreateDateColumn()
  @Expose()
  created_at!: Date;

  @UpdateDateColumn()
  @Expose()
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
