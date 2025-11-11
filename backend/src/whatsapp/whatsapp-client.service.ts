import { Injectable, Logger } from '@nestjs/common';
import { Client, LocalAuth, MessageMedia } from 'whatsapp-web.js';
import * as qrcode from 'qrcode';
import * as fs from 'fs';
import * as path from 'path';

interface WhatsappClient {
  client: Client;
  status: string;
  qrCode?: string;
}

@Injectable()
export class WhatsappClientService {
  private readonly logger = new Logger(WhatsappClientService.name);
  private clients: Map<string, WhatsappClient> = new Map();

  async createClient(instanceId: string): Promise<void> {
    if (this.clients.has(instanceId)) {
      this.logger.warn(`Cliente já existe para instância ${instanceId}`);
      return;
    }

    const client = new Client({
      authStrategy: new LocalAuth({
        dataPath: './whatsapp-sessions',
        clientId: instanceId,
      }),
      puppeteer: {
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--disable-gpu',
        ],
      },
    });

    const clientData: WhatsappClient = {
      client,
      status: 'initializing',
    };

    this.clients.set(instanceId, clientData);

    // Event handlers
    client.on('qr', async (qr) => {
      this.logger.log(`QR Code gerado para ${instanceId}`);
      try {
        const qrCodeDataUrl = await qrcode.toDataURL(qr);
        clientData.qrCode = qrCodeDataUrl;
        clientData.status = 'qr_code';
      } catch (error) {
        this.logger.error(`Erro ao gerar QR Code: ${error.message}`);
      }
    });

    client.on('authenticated', () => {
      this.logger.log(`Cliente autenticado: ${instanceId}`);
      clientData.status = 'authenticated';
      clientData.qrCode = undefined;
    });

    client.on('ready', () => {
      this.logger.log(`Cliente pronto: ${instanceId}`);
      clientData.status = 'connected';
    });

    client.on('disconnected', (reason) => {
      this.logger.warn(`Cliente desconectado: ${instanceId} - Razão: ${reason}`);
      clientData.status = 'disconnected';
    });

    client.on('auth_failure', (message) => {
      this.logger.error(`Falha na autenticação: ${instanceId} - ${message}`);
      clientData.status = 'error';
    });

    try {
      await client.initialize();
    } catch (error) {
      this.logger.error(`Erro ao inicializar cliente ${instanceId}: ${error.message}`);
      clientData.status = 'error';
      throw error;
    }
  }

  async destroyClient(instanceId: string): Promise<void> {
    const clientData = this.clients.get(instanceId);
    if (clientData) {
      try {
        await clientData.client.destroy();
        this.clients.delete(instanceId);
        this.logger.log(`Cliente destruído: ${instanceId}`);
      } catch (error) {
        this.logger.error(`Erro ao destruir cliente ${instanceId}: ${error.message}`);
      }
    }
  }

  getClient(instanceId: string): Client | undefined {
    return this.clients.get(instanceId)?.client;
  }

  getStatus(instanceId: string): string {
    return this.clients.get(instanceId)?.status || 'disconnected';
  }

  getQrCode(instanceId: string): string | undefined {
    return this.clients.get(instanceId)?.qrCode;
  }

  async sendMessage(
    instanceId: string,
    phoneNumber: string,
    message: string,
    imagePath?: string,
  ): Promise<void> {
    const client = this.getClient(instanceId);
    if (!client) {
      throw new Error('Cliente não encontrado');
    }

    const formattedNumber = this.formatPhoneNumber(phoneNumber);

    try {
      if (imagePath && fs.existsSync(imagePath)) {
        const media = MessageMedia.fromFilePath(imagePath);
        await client.sendMessage(`${formattedNumber}@c.us`, media, {
          caption: message,
        });
        this.logger.log(`Mensagem com imagem enviada para ${formattedNumber}`);
      } else {
        await client.sendMessage(`${formattedNumber}@c.us`, message);
        this.logger.log(`Mensagem enviada para ${formattedNumber}`);
      }
    } catch (error) {
      this.logger.error(`Erro ao enviar mensagem: ${error.message}`);
      throw error;
    }
  }

  private formatPhoneNumber(phone: string): string {
    const cleaned = phone.replace(/\D/g, '');

    if (cleaned.length === 11) {
      return `55${cleaned}`;
    }

    if (cleaned.length === 10) {
      return `55${cleaned}`;
    }

    return cleaned;
  }

  getAllClients(): Map<string, WhatsappClient> {
    return this.clients;
  }
}



