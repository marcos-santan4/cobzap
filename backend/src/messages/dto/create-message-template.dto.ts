import { IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMessageTemplateDto {
  @ApiProperty({ example: 'Lembrete 5 dias antes' })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'Olá {nome}, sua nota fiscal {nota} no valor de R$ {valor} vence em {dias} dias.',
  })
  @IsString()
  message: string;

  @ApiProperty({ required: false, example: 0, description: 'Dias após vencimento (negativo = antes)' })
  @IsNumber()
  @IsOptional()
  daysAfterDue?: number;

  @ApiProperty({ required: false, description: 'Dia mínimo para faixa' })
  @IsNumber()
  @IsOptional()
  minDays?: number;

  @ApiProperty({ required: false, description: 'Dia máximo para faixa' })
  @IsNumber()
  @IsOptional()
  maxDays?: number;

  @ApiProperty({ required: false, default: true })
  @IsBoolean()
  @IsOptional()
  useImage?: boolean;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  imagePath?: string;
}



