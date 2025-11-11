import { IsString, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWhatsappInstanceDto {
  @ApiProperty({ example: 'WhatsApp Principal' })
  @IsString()
  name: string;

  @ApiProperty({ example: '5511999999999' })
  @IsString()
  phoneNumber: string;

  @ApiProperty({ example: 15000, description: 'Intervalo de envio em milissegundos', default: 15000 })
  @IsNumber()
  @IsOptional()
  @Min(5000)
  sendInterval?: number;

  @ApiProperty({ required: false, description: 'ID do usuário (apenas admin)' })
  @IsString()
  @IsOptional()
  userId?: string;
}


