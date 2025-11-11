import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campaign, CampaignStatus } from './entities/campaign.entity';
import { CampaignMessage, MessageStatus } from './entities/campaign-message.entity';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { WhatsappService } from '../whatsapp/whatsapp.service';
import { MessagesService } from '../messages/messages.service';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(Campaign)
    private campaignRepository: Repository<Campaign>,
    @InjectRepository(CampaignMessage)
    private messageRepository: Repository<CampaignMessage>,
    private whatsappService: WhatsappService,
    private messagesService: MessagesService,
  ) {}

  async create(createDto: CreateCampaignDto, userId: string): Promise<Campaign> {
    const campaign = this.campaignRepository.create({
      ...createDto,
      userId,
    });

    return this.campaignRepository.save(campaign);
  }

  async findAll(userId: string, userRole: string): Promise<Campaign[]> {
    if (userRole === 'admin') {
      return this.campaignRepository.find({
        relations: ['whatsappInstance', 'user'],
        order: { createdAt: 'DESC' },
      });
    }

    return this.campaignRepository.find({
      where: { userId },
      relations: ['whatsappInstance'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string, userRole: string): Promise<Campaign> {
    const campaign = await this.campaignRepository.findOne({
      where: { id },
      relations: ['whatsappInstance', 'user', 'messages'],
    });

    if (!campaign) {
      throw new NotFoundException('Campanha não encontrada');
    }

    if (userRole !== 'admin' && campaign.userId !== userId) {
      throw new ForbiddenException('Acesso negado');
    }

    return campaign;
  }

  async start(id: string, userId: string, userRole: string): Promise<void> {
    const campaign = await this.findOne(id, userId, userRole);

    campaign.status = CampaignStatus.RUNNING;
    campaign.startedAt = new Date();
    await this.campaignRepository.save(campaign);

    // Inicia o processamento das mensagens
    this.processCampaign(campaign);
  }

  async pause(id: string, userId: string, userRole: string): Promise<void> {
    const campaign = await this.findOne(id, userId, userRole);

    campaign.status = CampaignStatus.PAUSED;
    await this.campaignRepository.save(campaign);
  }

  private async processCampaign(campaign: Campaign): Promise<void> {
    const messages = await this.messageRepository.find({
      where: { campaignId: campaign.id, status: MessageStatus.PENDING },
    });

    let messagesSent = 0;
    let currentTemplateIndex = 0;

    for (const message of messages) {
      // Verifica se campanha foi pausada
      const currentCampaign = await this.campaignRepository.findOne({
        where: { id: campaign.id },
      });

      if (currentCampaign.status !== CampaignStatus.RUNNING) {
        break;
      }

      try {
        // Se tem revezamento de mensagens
        if (campaign.rotateMessages && campaign.rotateEvery) {
          if (messagesSent > 0 && messagesSent % campaign.rotateEvery === 0) {
            currentTemplateIndex = (currentTemplateIndex + 1) % 3; // Assume 3 templates
          }
        }

        await this.whatsappService.sendMessage(
          campaign.whatsappInstanceId,
          message.phoneNumber,
          message.messageContent,
          message.imagePath,
        );

        message.status = MessageStatus.SENT;
        message.sentAt = new Date();
        messagesSent++;
      } catch (error) {
        message.status = MessageStatus.ERROR;
        message.errorMessage = error.message;
        currentCampaign.totalErrors++;
      }

      await this.messageRepository.save(message);
      currentCampaign.totalSent++;
      await this.campaignRepository.save(currentCampaign);

      // Aguarda intervalo configurado
      await this.delay(campaign.sendInterval);
    }

    // Marca campanha como completa
    const finalCampaign = await this.campaignRepository.findOne({
      where: { id: campaign.id },
    });
    finalCampaign.status = CampaignStatus.COMPLETED;
    finalCampaign.completedAt = new Date();
    await this.campaignRepository.save(finalCampaign);
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async remove(id: string, userId: string, userRole: string): Promise<void> {
    const campaign = await this.findOne(id, userId, userRole);
    await this.campaignRepository.remove(campaign);
  }
}



