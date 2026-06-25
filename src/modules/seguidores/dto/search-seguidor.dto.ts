import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchSeguidorDto {

    @ApiPropertyOptional({ description: 'ID del usuario que sigue' })
    @IsOptional()
    @IsString()
    seguidor_id?: string;

    @ApiPropertyOptional({ description: 'ID del usuario que es seguido' })
    @IsOptional()
    @IsString()
    seguido_id?: string;

    @ApiPropertyOptional({ description: 'Pagina', default: 1 })
    @IsOptional()
    page?: number;

    @ApiPropertyOptional({ description: 'Limite de resultados', default: 500 })
    @IsOptional()
    limit?: number;
}