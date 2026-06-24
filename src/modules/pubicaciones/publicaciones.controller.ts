import { Body, Controller, Post, Param, Put, Delete, Get, Query, Search } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { PublicacionesService } from "./publicaciones.service";
import { CreatePublicacionDto } from "./dto/create-publicacion.dto";
import { UpdateUserDto } from "../usuarios/dto/update-user.dto";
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

    @Delete(':id')
    remove(
        @Param('id')
        id: string,
    ) {
        return this.service.remove(id);
    }


}