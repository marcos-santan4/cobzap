import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('message_templates')
export class MessageTemplate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  message: string;

  @Column({ nullable: true })
  imagePath: string;

  @Column({ default: 0 })
  daysAfterDue: number; // Dias após vencimento (-5 = 5 dias antes)

  @Column({ nullable: true })
  minDays: number; // Para faixas de dias

  @Column({ nullable: true })
  maxDays: number; // Para faixas de dias

  @Column({ default: true })
  useImage: boolean;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}



