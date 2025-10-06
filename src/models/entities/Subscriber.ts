import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Generated } from 'typeorm';

export type SubscriberStatus = 'active' | 'unsubscribed' | 'bounced';

@Entity('subscribers')
export class Subscriber {
  @PrimaryGeneratedColumn()
  @Generated('increment')
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ type: 'enum', enum: ['active', 'unsubscribed', 'bounced'], default: 'active' })
  status!: SubscriberStatus;

  @Column({ nullable: true })
  verification_token?: string;

  @Column({ nullable: true })
  verified_at?: Date;

  @Column({ nullable: true })
  unsubscribed_at?: Date;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

