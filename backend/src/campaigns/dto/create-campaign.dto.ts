import { IsString, IsNumber, IsOptional, IsBoolean, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCampaignDto {
  @ApiProperty({ example: 'Campanha Outubro 2024' })
  @IsString()
  name: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'uuid-da-instancia-whatsapp' })
  @IsString()
  whatsappInstanceId: string;

  @ApiProperty({ example: 10000, description: 'Intervalo de envio em milissegundos' })
  @IsNumber()
  @IsOptional()
  @Min(5000)
  sendInterval?: number;

  @ApiProperty({ default: false, description: 'Ativar revezamento de mensagens' })
  @IsBoolean()
  @IsOptional()
  rotateMessages?: boolean;

  @ApiProperty({ required: false, description: 'Revezar a cada X mensagens' })
  @IsNumber()
  @IsOptional()
  @Min(1)
  rotateEvery?: number;
}



