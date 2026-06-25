import { Body, Controller, Post, Param, Put, Patch, Delete, Get, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { ReaccionesService } from "./reacciones.service";
import { CreateReaccionDto } from "./dto/create-reaccion.dto";
import { SearchReaccionDto } from "./dto/search-reaccion.dto";
import { UpdateReaccionDto } from "./dto/update-reaccion.dto";

@ApiTags('Reacciones')
@Controller('Reacciones')
export class ReaccionesController {
    constructor(
        private readonly service: ReaccionesService,
    ) {}

    @Post()
    create(
        @Body()
        dto: CreateReaccionDto
    ) {
        return this.service.create(dto);
    }

    @Get()
    findAll(
        @Query()
        search: SearchReaccionDto
    ) {
        return this.service.findAll(search);
    }

    @Get('inactivos')            // ← debe ir ANTES de :id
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
        dto: UpdateReaccionDto,
    ) {
        return this.service.update(id, dto);
    }

    @Patch(':id')              
    partialUpdate(
        @Param('id')
        id: string,

        @Body()
        dto: UpdateReaccionDto,
    ) {
        return this.service.partialUpdate(id, dto);
    }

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