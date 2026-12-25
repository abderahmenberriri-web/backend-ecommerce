import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Clavier' })
  name!: string;

  @ApiPropertyOptional({ example: 'Clavier sans fil' })
  description?: string;

  @ApiProperty({ example: 50 })
  price!: number;

  @ApiPropertyOptional({ example: 10 })
  stock?: number;

  @ApiPropertyOptional({ example: 'Informatique' })
  category?: string;
}