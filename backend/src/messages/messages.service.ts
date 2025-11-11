import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MessageTemplate } from './entities/message-template.entity';
import { CreateMessageTemplateDto } from './dto/create-message-template.dto';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(MessageTemplate)
    private templateRepository: Repository<MessageTemplate>,
  ) {}

  async create(createDto: CreateMessageTemplateDto, userId: string): Promise<MessageTemplate> {
    const template = this.templateRepository.create({
      ...createDto,
      userId,
    });

    return this.templateRepository.save(template);
  }

  async findAll(userId: string, userRole: string): Promise<MessageTemplate[]> {
    if (userRole === 'admin') {
      return this.templateRepository.find({
        relations: ['user'],
        order: { createdAt: 'DESC' },
      });
    }

    return this.templateRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string, userRole: string): Promise<MessageTemplate> {
    const template = await this.templateRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!template) {
      throw new NotFoundException('Template não encontrado');
    }

    if (userRole !== 'admin' && template.userId !== userId) {
      throw new ForbiddenException('Acesso negado');
    }

    return template;
  }

  async update(
    id: string,
    updateDto: Partial<CreateMessageTemplateDto>,
    userId: string,
    userRole: string,
  ): Promise<MessageTemplate> {
    const template = await this.findOne(id, userId, userRole);

    Object.assign(template, updateDto);

    return this.templateRepository.save(template);
  }

  async remove(id: string, userId: string, userRole: string): Promise<void> {
    const template = await this.findOne(id, userId, userRole);
    await this.templateRepository.remove(template);
  }

  async findByDaysOverdue(daysOverdue: number, userId: string): Promise<MessageTemplate | null> {
    const templates = await this.templateRepository.find({
      where: { userId, isActive: true },
    });

    // Procura por dias específicos
    let template = templates.find((t) => t.daysAfterDue === daysOverdue);

    // Se não encontrou, procura por faixa
    if (!template) {
      template = templates.find(
        (t) =>
          t.minDays !== null &&
          t.maxDays !== null &&
          daysOverdue >= t.minDays &&
          daysOverdue <= t.maxDays,
      );
    }

    return template || null;
  }

  interpolateMessage(
    template: string,
    data: {
      nome: string;
      nota: string;
      valor: string;
      vencimento: string;
      dias: number;
    },
  ): string {
    return template
      .replace(/{nome}/g, data.nome)
      .replace(/{nota}/g, data.nota)
      .replace(/{valor}/g, data.valor)
      .replace(/{vencimento}/g, data.vencimento)
      .replace(/{dias}/g, data.dias.toString());
  }
}



