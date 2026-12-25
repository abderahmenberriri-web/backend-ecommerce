import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Ali' })
  name!: string;

  @ApiProperty({ example: 'ali@test.com' })
  email!: string;
}