import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WhatsappInstance, WhatsappStatus } from './entities/whatsapp-instance.entity';
import { CreateWhatsappInstanceDto } from './dto/create-whatsapp-instance.dto';
import { UpdateWhatsappInstanceDto } from './dto/update-whatsapp-instance.dto';
import { WhatsappClientService } from './whatsapp-client.service';

@Injectable()
export class WhatsappService {
  constructor(
    @InjectRepository(WhatsappInstance)
    private whatsappRepository: Repository<WhatsappInstance>,
    private whatsappClientService: WhatsappClientService,
  ) {}

  async create(
    createDto: CreateWhatsappInstanceDto,
    userId: string,
    userRole: string,
  ): Promise<WhatsappInstance> {
    const targetUserId = userRole === 'admin' && createDto.userId ? createDto.userId : userId;

    const instance = this.whatsappRepository.create({
      ...createDto,
      userId: targetUserId,
      status: WhatsappStatus.DISCONNECTED,
    });

    const saved = await this.whatsappRepository.save(instance);

    // Inicializa o cliente WhatsApp
    await this.whatsappClientService.createClient(saved.id);

    return saved;
  }

  async findAll(userId: string, userRole: string): Promise<WhatsappInstance[]> {
    if (userRole === 'admin') {
      return this.whatsappRepository.find({
        relations: ['user'],
        order: { createdAt: 'DESC' },
      });
    }

    return this.whatsappRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string, userRole: string): Promise<WhatsappInstance> {
    const instance = await this.whatsappRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!instance) {
      throw new NotFoundException('Instância não encontrada');
    }

    if (userRole !== 'admin' && instance.userId !== userId) {
      throw new ForbiddenException('Acesso negado');
    }

    // Atualiza status do cliente
    const status = this.whatsappClientService.getStatus(id);
    if (status && status !== instance.status) {
      instance.status = status as WhatsappStatus;
      await this.whatsappRepository.save(instance);
    }

    return instance;
  }

  async update(
    id: string,
    updateDto: UpdateWhatsappInstanceDto,
    userId: string,
    userRole: string,
  ): Promise<WhatsappInstance> {
    const instance = await this.findOne(id, userId, userRole);

    Object.assign(instance, updateDto);

    return this.whatsappRepository.save(instance);
  }

  async remove(id: string, userId: string, userRole: string): Promise<void> {
    const instance = await this.findOne(id, userId, userRole);

    await this.whatsappClientService.destroyClient(id);
    await this.whatsappRepository.remove(instance);
  }

  async connect(id: string, userId: string, userRole: string): Promise<void> {
    const instance = await this.findOne(id, userId, userRole);

    await this.whatsappClientService.createClient(id);

    instance.status = WhatsappStatus.CONNECTING;
    await this.whatsappRepository.save(instance);
  }

  async disconnect(id: string, userId: string, userRole: string): Promise<void> {
    const instance = await this.findOne(id, userId, userRole);

    await this.whatsappClientService.destroyClient(id);

    instance.status = WhatsappStatus.DISCONNECTED;
    instance.qrCode = null;
    await this.whatsappRepository.save(instance);
  }

  async getQrCode(id: string, userId: string, userRole: string): Promise<string | null> {
    await this.findOne(id, userId, userRole);

    return this.whatsappClientService.getQrCode(id) || null;
  }

  async sendMessage(
    id: string,
    phoneNumber: string,
    message: string,
    imagePath?: string,
  ): Promise<void> {
    await this.whatsappClientService.sendMessage(id, phoneNumber, message, imagePath);
  }
}



