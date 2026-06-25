import { Body, Controller, Post, Param, Put, Delete, Get, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { SeguidoresService } from "./seguidores.service";
import { CreateSeguidorDto } from "./dto/create-seguidor.dto";
import { SearchSeguidorDto } from "./dto/search-seguidor.dto";
import { UpdateSeguidorDto } from "./dto/update-seguidor.dto";

@ApiTags('Seguidores')
@Controller('Seguidores')
export class SeguidoresController {
    constructor(
        private readonly service: SeguidoresService,
    ) {}

    @Post()
    create(
        @Body()
        dto: CreateSeguidorDto
    ) {
        return this.service.create(dto);
    }

    @Get()
    findAll(
        @Query()
        search: SearchSeguidorDto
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
        dto: UpdateSeguidorDto,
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
}