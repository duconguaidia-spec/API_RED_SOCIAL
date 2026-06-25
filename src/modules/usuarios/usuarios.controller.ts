import { Body, Controller, Post, Param, Put, Delete, Get, Query, Patch } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { UsuariosService } from "./usuarios.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateRoleDto } from "../roles/dto/update-role.dto";
import { SearchUserDto } from "./dto/search-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";

@ApiTags('Usuarios')
@Controller('Usuarios')

export class UsuariosController{
    constructor(
        private readonly service:
        UsuariosService,
    ){}


    @Post()
    create(
        @Body()
        dto:CreateUserDto
    ){
        return this.service.create(dto)
    }
    @Get()
    findAll(
        @Query()
        search:SearchUserDto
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
        dto: UpdateUserDto,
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
     * Consultar usuarios inactivos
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
        dto: UpdateUserDto,
    ) {
        return this.service.partialUpdate(
            id, dto
        );
    }

    /**
     * Restaurar usuario eliminado
     */
    @Patch(':id/restaurar')
    restore(
        @Param('id')
        id: string,
    ) {
        return this.service.restore(id);
    }
}