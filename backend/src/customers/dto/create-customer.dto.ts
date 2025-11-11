import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCustomerDto {
  @ApiProperty({ example: 'João Silva' })
  @IsString()
  name: string;

  @ApiProperty({ example: '73988435001' })
  @IsString()
  phoneNumber: string;

  @ApiProperty({ required: false, example: 'joao@email.com' })
  @IsString()
  @IsOptional()
  email?: string;

  @ApiProperty({ required: false, example: '12345678900' })
  @IsString()
  @IsOptional()
  document?: string;

  @ApiProperty({ required: false, example: 'Empresa XYZ Ltda' })
  @IsString()
  @IsOptional()
  company?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({ required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
