import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchComentarioDto {

    @ApiPropertyOptional({ description: 'Filtrar por contenido del comentario' })
    @IsOptional()
    @IsString()
    contenido?: string;

    @ApiPropertyOptional({ description: 'ID de la publicacion para filtrar sus comentarios' })
    @IsOptional()
    @IsString()
    publicacion_id?: string;  

    @ApiPropertyOptional({ description: 'ID del usuario para filtrar sus comentarios' })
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