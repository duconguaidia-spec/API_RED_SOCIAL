import { Body, Controller, Post, Param, Put, Delete, Get, Query, Search, Patch } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { PublicacionesService } from "./publicaciones.service";
import { CreatePublicacionDto } from "./dto/create-publicacion.dto";
import { SearchPublicacionDto } from "./dto/search-publicacion.dto";
import { UpdatePublicacionDto } from "./dto/update-publicacion.dto";

@ApiTags('Publicacion')
@Controller('Publicacion')

export class PublicacionesController{
    constructor(
        private readonly service:
        PublicacionesService,
    ){}


    @Post()
    create(
        @Body()
        dto:CreatePublicacionDto
    ){
        return this.service.create(dto)
    }
    @Get()
    findAll(
        @Query()
        search:SearchPublicacionDto
    ) {
        return this.service.findAll(search);
    }

    /**
     * Consultar roles inactivos
     */
    @Get('inactivos')    
    findInactive() {
        return this.service.findInactive();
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
        dto: UpdatePublicacionDto,
    ) {
        return this.service.update(id, dto);
    }

    /**
     * Actualizacion Parcial
     */
    @Patch(':id')
    partialUpdate(
        @Param('id')
        id: string,
        @Body()
        dto: UpdatePublicacionDto,
    ) {
        return this.service.partialUpdate(
            id, dto
        );
    }
    
    /**
     * Restaurar rol eliminado
     */
    @Patch(':id/restaurar')
    restore(
        @Param('id')
        id: string,
    ) {
        return this.service.restore(id);
    }

    @Delete(':id')
    remove(
        @Param('id')
        id: string,
    ) {
        return this.service.remove(id);
    }


}