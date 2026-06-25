import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePublicacionDto {
    @ApiProperty({
        description: 'Descripcion',
        minLength: 3,
        maxLength: 500,
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3, { message: 'La descripcion debe tener mas de 3 caracteres' })
    @MaxLength(500, { message: 'La descripcion no debe exceder los 500 caracteres' })
    contenido!: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    usuario_id!: string;
}