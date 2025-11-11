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
import { User } from '../../users/entities/user.entity';
import { Campaign } from '../../campaigns/entities/campaign.entity';

export enum WhatsappStatus {
  DISCONNECTED = 'disconnected',
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  QR_CODE = 'qr_code',
  AUTHENTICATED = 'authenticated',
  ERROR = 'error',
}

@Entity('whatsapp_instances')
export class WhatsappInstance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  phoneNumber: string;

  @Column({
    type: 'enum',
    enum: WhatsappStatus,
    default: WhatsappStatus.DISCONNECTED,
  })
  status: WhatsappStatus;

  @Column({ nullable: true, type: 'text' })
  qrCode: string;

  @Column({ default: 15000 }) // 15 segundos em milissegundos
  sendInterval: number;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => User, (user) => user.whatsappInstances, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @OneToMany(() => Campaign, (campaign) => campaign.whatsappInstance)
  campaigns: Campaign[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}


