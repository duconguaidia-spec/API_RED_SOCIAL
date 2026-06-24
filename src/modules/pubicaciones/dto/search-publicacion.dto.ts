import { IsOptional } from 'class-validator';

export class SearchUserDto {
    @IsOptional()
    contenido?: string;

    @IsOptional()
    page?: number;

    @IsOptional()
    limit?: number;
}