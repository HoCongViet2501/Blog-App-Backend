import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';
import { User } from './UserEntity.js';

@Entity('page_views')
export class PageView {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column({ nullable: true })
  post_id?: number;

  @Column({ nullable: true })
  page_url?: string;

  @Column({ nullable: true })
  referrer_url?: string;

  @Column({ nullable: true })
  user_id?: number;

  @Column({ nullable: true })
  ip_address?: string;

  @Column({ nullable: true })
  user_agent?: string;

  @Column({ nullable: true })
  session_id?: string;

  @Column({ nullable: true })
  country_code?: string;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('Post', 'page_views', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;

  @ManyToOne('User', 'page_views', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'user_id' })
  user?: User;
}

