import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Generated } from 'typeorm';
import { User } from './UserEntity.js';

@Entity('search_queries')
export class SearchQuery {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  query_text!: string;

  @Column({ default: 0 })
  results_count!: number;

  @Column({ nullable: true })
  user_id?: number;

  @Column({ nullable: true })
  ip_address?: string;

  @CreateDateColumn()
  created_at!: Date;

  // Relations
  @ManyToOne('User', 'search_queries', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'user_id' })
  user?: User;
}

