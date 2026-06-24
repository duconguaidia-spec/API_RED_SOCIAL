import { IsOptional } from 'class-validator';

export class SearchPublicacionDto {
    @IsOptional()
    contenido?: string;

    @IsOptional()
    page?: number;

    @IsOptional()
    limit?: number;
}