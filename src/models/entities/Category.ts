import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn, Generated } from 'typeorm';
import { Post } from './Post.js';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  slug!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ nullable: true })
  parent_category_id?: number;

  @Column({ default: 0 })
  display_order!: number;

  @Column({ default: true })
  is_active!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne('Category', 'children', { 
    nullable: true,
    createForeignKeyConstraints: false,
  })
  @JoinColumn({ name: 'parent_category_id' })
  parent?: Category;

  @OneToMany('Category', 'parent', {
    createForeignKeyConstraints: false,
  })
  children?: Category[];

  @OneToMany('Post', 'category', {
    createForeignKeyConstraints: false,
  })
  posts?: Post[];
}

