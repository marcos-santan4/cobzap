import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { WhatsappInstance } from '../../whatsapp/entities/whatsapp-instance.entity';
import { User } from '../../users/entities/user.entity';
import { CampaignMessage } from './campaign-message.entity';

export enum CampaignStatus {
  DRAFT = 'draft',
  RUNNING = 'running',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  ERROR = 'error',
}

@Entity('campaigns')
export class Campaign {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: CampaignStatus,
    default: CampaignStatus.DRAFT,
  })
  status: CampaignStatus;

  @Column({ default: 10000 }) // Intervalo em milissegundos
  sendInterval: number;

  @Column({ default: false })
  rotateMessages: boolean; // Revezar mensagens

  @Column({ nullable: true })
  rotateEvery: number; // Revezar a cada X mensagens

  @ManyToOne(() => WhatsappInstance, (instance) => instance.campaigns, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'whatsappInstanceId' })
  whatsappInstance: WhatsappInstance;

  @Column()
  whatsappInstanceId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @OneToMany(() => CampaignMessage, (message) => message.campaign)
  messages: CampaignMessage[];

  @Column({ default: 0 })
  totalSent: number;

  @Column({ default: 0 })
  totalErrors: number;

  @Column({ nullable: true })
  startedAt: Date;

  @Column({ nullable: true })
  completedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}



