import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';

export type SocialPlatform = 'twitter' | 'facebook' | 'linkedin' | 'reddit' | 'pinterest';

@Entity('social_shares')
export class SocialShare {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  post_id!: number;

  @Column({ type: 'enum', enum: ['twitter', 'facebook', 'linkedin', 'reddit', 'pinterest'] })
  platform!: SocialPlatform;

  @Column({ default: 0 })
  share_count!: number;

  @UpdateDateColumn()
  last_updated!: Date;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('Post', 'social_shares', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;
}

