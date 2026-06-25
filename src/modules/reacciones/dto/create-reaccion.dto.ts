import { IsNotEmpty, IsString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReaccionDto {

    @ApiProperty({
        description: 'Tipo de reaccion',
        enum: ['like', 'love', 'haha', 'wow', 'sad', 'angry'],
        example: 'like',
    })
    @IsString()
    @IsNotEmpty()
    @IsIn(['like', 'love', 'haha', 'wow', 'sad', 'angry'], {
        message: 'El tipo de reaccion debe ser: like, love, haha, wow, sad o angry'
    })
    tipo_reaccion!: string;

    @ApiProperty({ description: 'ID del usuario que reacciona' })
    @IsString()
    @IsNotEmpty()
    usuario_id!: string;

    @ApiProperty({ description: 'ID de la publicacion a la que reacciona' })
    @IsString()
    @IsNotEmpty()
    publicacion_id!: string;
}