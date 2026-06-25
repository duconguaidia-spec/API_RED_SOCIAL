import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSeguidorDto {

    @ApiProperty({ description: 'ID del usuario que sigue' })
    @IsString()
    @IsNotEmpty()
    seguidor_id!: string;

    @ApiProperty({ description: 'ID del usuario que es seguido' })
    @IsString()
    @IsNotEmpty()
    seguido_id!: string;
}