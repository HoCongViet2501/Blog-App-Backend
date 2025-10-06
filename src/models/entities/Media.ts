import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { User } from './UserEntity.js';
import { Post } from './Post.js';

@Entity('media')
export class Media {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  file_url!: string;

  @Column()
  file_name!: string;

  @Column({ nullable: true })
  file_type?: string;

  @Column({ nullable: true })
  file_size_bytes?: number;

  @Column({ nullable: true })
  alt_text?: string;

  @Column({ type: 'text', nullable: true })
  caption?: string;

  @Column({ nullable: true })
  uploaded_by_id?: number;

  @Column({ nullable: true })
  post_id?: number;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('User', 'media', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'uploaded_by_id' })
  uploaded_by?: User;

  @ManyToOne(() => Post, { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'post_id' })
  post?: Post;
}

