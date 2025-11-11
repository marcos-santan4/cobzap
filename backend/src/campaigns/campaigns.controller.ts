import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CampaignsService } from './campaigns.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('campaigns')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('campaigns')
export class CampaignsController {
  constructor(private readonly campaignsService: CampaignsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar nova campanha' })
  @ApiResponse({ status: 201, description: 'Campanha criada com sucesso' })
  create(@Body() createDto: CreateCampaignDto, @Request() req) {
    return this.campaignsService.create(createDto, req.user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as campanhas' })
  @ApiResponse({ status: 200, description: 'Lista de campanhas' })
  findAll(@Request() req) {
    return this.campaignsService.findAll(req.user.userId, req.user.role);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar campanha por ID' })
  @ApiResponse({ status: 200, description: 'Campanha encontrada' })
  @ApiResponse({ status: 404, description: 'Campanha não encontrada' })
  findOne(@Param('id') id: string, @Request() req) {
    return this.campaignsService.findOne(id, req.user.userId, req.user.role);
  }

  @Post(':id/start')
  @ApiOperation({ summary: 'Iniciar campanha' })
  @ApiResponse({ status: 200, description: 'Campanha iniciada' })
  start(@Param('id') id: string, @Request() req) {
    return this.campaignsService.start(id, req.user.userId, req.user.role);
  }

  @Post(':id/pause')
  @ApiOperation({ summary: 'Pausar campanha' })
  @ApiResponse({ status: 200, description: 'Campanha pausada' })
  pause(@Param('id') id: string, @Request() req) {
    return this.campaignsService.pause(id, req.user.userId, req.user.role);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar campanha' })
  @ApiResponse({ status: 200, description: 'Campanha deletada' })
  remove(@Param('id') id: string, @Request() req) {
    return this.campaignsService.remove(id, req.user.userId, req.user.role);
  }
}



