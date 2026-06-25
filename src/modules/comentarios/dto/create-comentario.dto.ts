import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateComentarioDto {  
    @ApiProperty({
        description: 'Contenido del comentario',
        minLength: 3,
        maxLength: 500,
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3, { message: 'El comentario debe tener mas de 3 caracteres' })
    @MaxLength(500, { message: 'El comentario no debe exceder los 500 caracteres' })
    contenido!: string;

    @ApiProperty({ description: 'ID del usuario que comenta' })
    @IsString()
    @IsNotEmpty()
    usuario_id!: string;

    @ApiProperty({ description: 'ID de la publicacion comentada' })
    @IsString()
    @IsNotEmpty()
    publicacion_id!: string;  
}