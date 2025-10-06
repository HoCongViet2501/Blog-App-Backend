import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';
import { User } from './UserEntity.js';

@Entity('post_revisions')
export class PostRevision {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  post_id!: number;

  @Column({ nullable: true })
  title?: string;

  @Column({ type: 'text', nullable: true })
  content?: string;

  @Column({ type: 'text', nullable: true })
  excerpt?: string;

  @Column({ nullable: true })
  revised_by_id?: number;

  @Column({ type: 'text', nullable: true })
  revision_note?: string;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('Post', 'revisions', {
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;

  @ManyToOne(() => User, { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'revised_by_id' })
  revised_by?: User;
}

