import { Body, Controller, Post, Param, Put, Delete, Get, Query, Patch } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { ComentariosService } from "./comentarios.service";
import { CreateComentarioDto } from "./dto/create-comentario.dto";
import { SearchComentarioDto } from "./dto/search-comentario.dto";
import { UpdateComentarioDto } from "./dto/update-comentario.dto";

@ApiTags('Comentarios')
@Controller('Comentarios')
export class ComentariosController {
    constructor(
        private readonly service: ComentariosService,
    ) {}

    @Post()
    create(
        @Body()
        dto: CreateComentarioDto
    ) {
        return this.service.create(dto);
    }

    @Get()
    findAll(
        @Query()
        search: SearchComentarioDto
    ) {
        return this.service.findAll(search);
    }

    @Get(':id')
    findOne(
        @Param('id')
        id: string,
    ) {
        return this.service.findOne(id);
    }

    @Put(':id')
    update(
        @Param('id')
        id: string,

        @Body()
        dto: UpdateComentarioDto,
    ) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    remove(
        @Param('id')
        id: string,
    ) {
        return this.service.remove(id);
    }
    
    /**
     * Consultar inactivos
     */
    @Get('inactivos')    
    findInactive() {
        return this.service.findInactive();
    }

    /**
     * Actualizacion Parcial
     */
    @Patch(':id')
    partialUpdate(
        @Param('id')
        id: string,
        @Body()
        dto: UpdateComentarioDto,
    ) {
        return this.service.partialUpdate(
            id, dto
        );
    }

    /**
     * Restaurar eliminado
     */
    @Patch(':id/restaurar')
    restore(
        @Param('id')
        id: string,
    ) {
        return this.service.restore(id);
    }
}