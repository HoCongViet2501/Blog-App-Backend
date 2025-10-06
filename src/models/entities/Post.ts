import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn, Generated } from 'typeorm';
import { User } from './UserEntity.js';
import { Category } from './Category.js';
import { Comment } from './Comment.js';
import { PostTag } from './PostTag.js';
import { PostReaction } from './PostReaction.js';
import { PageView } from './PageView.js';
import { RelatedPost } from './RelatedPost.js';
import { PostRevision } from './PostRevision.js';
import { SocialShare } from './SocialShare.js';

export type PostType = 'article' | 'news' | 'tutorial';
export type PostStatus = 'draft' | 'published' | 'archived';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  title!: string;

  @Column({ unique: true })
  slug!: string;

  @Column({ type: 'text', nullable: true })
  excerpt?: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ nullable: true })
  featured_image_url?: string;

  @Column()
  author_id!: number;

  @Column({ nullable: true })
  category_id?: number;

  @Column({ type: 'enum', enum: ['article', 'news', 'tutorial'], default: 'article' })
  post_type!: PostType;

  @Column({ type: 'enum', enum: ['draft', 'published', 'archived'], default: 'draft' })
  status!: PostStatus;

  @Column({ default: false })
  is_featured!: boolean;

  @Column({ default: true })
  is_comments_enabled!: boolean;

  @Column({ default: 0 })
  view_count!: number;

  @Column({ nullable: true })
  reading_time_minutes?: number;

  @Column({ nullable: true })
  meta_title?: string;

  @Column({ type: 'text', nullable: true })
  meta_description?: string;

  @Column({ nullable: true })
  meta_keywords?: string;

  @Column({ nullable: true })
  published_at?: Date;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne('User', 'posts', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'author_id' })
  author?: User;

  @ManyToOne('Category', 'posts', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'category_id' })
  category?: Category;

  @OneToMany('Comment', 'post', {
    createForeignKeyConstraints: false,
  })
  comments?: Comment[];

  @OneToMany('PostTag', 'post', {
    createForeignKeyConstraints: false,
  })
  post_tags?: PostTag[];

  @OneToMany('PostReaction', 'post', {
    createForeignKeyConstraints: false,
  })
  reactions?: PostReaction[];

  @OneToMany('PageView', 'post', {
    createForeignKeyConstraints: false,
  })
  page_views?: PageView[];

  @OneToMany('RelatedPost', 'post', {
    createForeignKeyConstraints: false,
  })
  related_posts?: RelatedPost[];

  @OneToMany('PostRevision', 'post', {
    createForeignKeyConstraints: false,
  })
  revisions?: PostRevision[];

  @OneToMany('SocialShare', 'post', {
    createForeignKeyConstraints: false,
  })
  social_shares?: SocialShare[];
}

