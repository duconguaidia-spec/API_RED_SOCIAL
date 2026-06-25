import { IsOptional, IsString, IsIn } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchReaccionDto {

    @ApiPropertyOptional({
        description: 'Filtrar por tipo de reaccion',
        enum: ['like', 'love', 'haha', 'wow', 'sad', 'angry'],
    })
    @IsOptional()
    @IsString()
    @IsIn(['like', 'love', 'haha', 'wow', 'sad', 'angry'], {
        message: 'El tipo de reaccion debe ser: like, love, haha, wow, sad o angry'
    })
    tipo_reaccion?: string;

    @ApiPropertyOptional({ description: 'ID de la publicacion para filtrar sus reacciones' })
    @IsOptional()
    @IsString()
    publicacion_id?: string;

    @ApiPropertyOptional({ description: 'ID del usuario para filtrar sus reacciones' })
    @IsOptional()
    @IsString()
    usuario_id?: string;

    @ApiPropertyOptional({ description: 'Pagina', default: 1 })
    @IsOptional()
    page?: number;

    @ApiPropertyOptional({ description: 'Limite de resultados', default: 500 })
    @IsOptional()
    limit?: number;
}