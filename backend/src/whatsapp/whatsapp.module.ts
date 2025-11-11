import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WhatsappService } from './whatsapp.service';
import { WhatsappController } from './whatsapp.controller';
import { WhatsappInstance } from './entities/whatsapp-instance.entity';
import { WhatsappClientService } from './whatsapp-client.service';

@Module({
  imports: [TypeOrmModule.forFeature([WhatsappInstance])],
  controllers: [WhatsappController],
  providers: [WhatsappService, WhatsappClientService],
  exports: [WhatsappService, WhatsappClientService],
})
export class WhatsappModule {}



