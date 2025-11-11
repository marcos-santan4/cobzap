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
import { MessagesService } from './messages.service';
import { CreateMessageTemplateDto } from './dto/create-message-template.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('messages')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @ApiOperation({ summary: 'Criar novo template de mensagem' })
  @ApiResponse({ status: 201, description: 'Template criado com sucesso' })
  create(@Body() createDto: CreateMessageTemplateDto, @Request() req) {
    return this.messagesService.create(createDto, req.user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os templates' })
  @ApiResponse({ status: 200, description: 'Lista de templates' })
  findAll(@Request() req) {
    return this.messagesService.findAll(req.user.userId, req.user.role);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar template por ID' })
  @ApiResponse({ status: 200, description: 'Template encontrado' })
  @ApiResponse({ status: 404, description: 'Template não encontrado' })
  findOne(@Param('id') id: string, @Request() req) {
    return this.messagesService.findOne(id, req.user.userId, req.user.role);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar template' })
  @ApiResponse({ status: 200, description: 'Template atualizado' })
  update(
    @Param('id') id: string,
    @Body() updateDto: CreateMessageTemplateDto,
    @Request() req,
  ) {
    return this.messagesService.update(id, updateDto, req.user.userId, req.user.role);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar template' })
  @ApiResponse({ status: 200, description: 'Template deletado' })
  remove(@Param('id') id: string, @Request() req) {
    return this.messagesService.remove(id, req.user.userId, req.user.role);
  }
}



