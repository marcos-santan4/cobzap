import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { WhatsappService } from './whatsapp.service';
import { CreateWhatsappInstanceDto } from './dto/create-whatsapp-instance.dto';
import { UpdateWhatsappInstanceDto } from './dto/update-whatsapp-instance.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('whatsapp')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('whatsapp')
export class WhatsappController {
  constructor(private readonly whatsappService: WhatsappService) {}

  @Post()
  @ApiOperation({ summary: 'Criar nova instância WhatsApp' })
  @ApiResponse({ status: 201, description: 'Instância criada com sucesso' })
  create(@Body() createDto: CreateWhatsappInstanceDto, @Request() req) {
    return this.whatsappService.create(createDto, req.user.userId, req.user.role);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as instâncias' })
  @ApiResponse({ status: 200, description: 'Lista de instâncias' })
  findAll(@Request() req) {
    return this.whatsappService.findAll(req.user.userId, req.user.role);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar instância por ID' })
  @ApiResponse({ status: 200, description: 'Instância encontrada' })
  @ApiResponse({ status: 404, description: 'Instância não encontrada' })
  findOne(@Param('id') id: string, @Request() req) {
    return this.whatsappService.findOne(id, req.user.userId, req.user.role);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar instância' })
  @ApiResponse({ status: 200, description: 'Instância atualizada' })
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateWhatsappInstanceDto,
    @Request() req,
  ) {
    return this.whatsappService.update(id, updateDto, req.user.userId, req.user.role);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar instância' })
  @ApiResponse({ status: 200, description: 'Instância deletada' })
  remove(@Param('id') id: string, @Request() req) {
    return this.whatsappService.remove(id, req.user.userId, req.user.role);
  }

  @Post(':id/connect')
  @ApiOperation({ summary: 'Conectar instância WhatsApp' })
  @ApiResponse({ status: 200, description: 'Conexão iniciada' })
  connect(@Param('id') id: string, @Request() req) {
    return this.whatsappService.connect(id, req.user.userId, req.user.role);
  }

  @Post(':id/disconnect')
  @ApiOperation({ summary: 'Desconectar instância WhatsApp' })
  @ApiResponse({ status: 200, description: 'Desconectado com sucesso' })
  disconnect(@Param('id') id: string, @Request() req) {
    return this.whatsappService.disconnect(id, req.user.userId, req.user.role);
  }

  @Get(':id/qrcode')
  @ApiOperation({ summary: 'Obter QR Code para conexão' })
  @ApiResponse({ status: 200, description: 'QR Code obtido' })
  async getQrCode(@Param('id') id: string, @Request() req) {
    const qrCode = await this.whatsappService.getQrCode(id, req.user.userId, req.user.role);
    return { qrCode };
  }
}



