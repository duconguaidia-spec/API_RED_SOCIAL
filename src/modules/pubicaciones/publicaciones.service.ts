import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Publicacion, PublicacionDocument } from './schemas/publicacion.schema';
import { Model } from 'mongoose';
import { CreatePublicacionDto } from "./dto/create-publicacion.dto";
import { ResponseHelper } from "src/common/helpers/response.helper";
import { SearchPublicacionDto } from "./dto/search-publicacion.dto";
import { UpdatePublicacionDto } from "./dto/update-publicacion.dto";

@Injectable()
export class PublicacionesService {
    constructor(
        @InjectModel(Publicacion.name)
        private readonly publicacionModel: Model<PublicacionDocument>
    ) {}

    /**
     * Metodo para agregar el contenido de la publicacion
     */
    async create(dto: CreatePublicacionDto) {

        const publicacion = await this.publicacionModel.create(dto);

        return ResponseHelper.succes(publicacion, 201);
    } 

    /**
     * Consultar Publicacion
     */
    async findAll(search: SearchPublicacionDto) {
        // Crear filtro
        const filter: any = { activo: true };

        // Filtro por contenido
        if (search.contenido) {
            filter.contenido = {
                $regex: search.contenido,
                $options: 'i' 
            };
        }

        const page = Number(search.page) || 1;
        const limit = Number(search.limit) || 500;

        // Consulta
        const data = await this.publicacionModel
            .find(filter)
            .populate('usuario_id')
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await this.publicacionModel.countDocuments(filter);

        return ResponseHelper.succes({ total, page, limit, data });
    }

    /**
     * Consulta roles eliminados logicamente
     */
    async findInactive() {
        const roles = await this.publicacionModel.find({ activo: false });
        return ResponseHelper.succes(roles);
    }

    /**
     * Consulta por id de usuario
     */

    async findOne(id:string){
        const publicacion = await this.publicacionModel.findById(id).populate('usuario_id');

        if(!publicacion){
            throw new NotFoundException('Publicacion no encontrada')
        }

        return ResponseHelper.succes(publicacion)
    }

    /**
     * Actualizar parcial
     */
    async partialUpdate(id: string, dto: UpdatePublicacionDto) {
        const role = await this.publicacionModel.findById(id);

        if (!role) {
            throw new NotFoundException('publicacion no encontrada');
        }

        const updatedRole = await this.publicacionModel.findByIdAndUpdate(id, { $set: dto }, { new: true });

        return ResponseHelper.succes(updatedRole);
    }

    /**
     * Actualizacion de horarios
     */

    async update(id:string, dto:UpdatePublicacionDto){
        const user = await this.publicacionModel.findById(id)

        if(!user){
            throw new NotFoundException('No se encontro la publicacion')
        }

        const updatepublicacion = await this.publicacionModel.findByIdAndUpdate(id, dto, { new: true })

        return ResponseHelper.succes(updatepublicacion)

    }

    /**
     * Soft delete
     */

    async remove(id:string){
        const publicacion = await this.publicacionModel.findById(id)

        if(!publicacion){
            throw new NotFoundException('Publicacion No encontrada')
        }

        const deletedpublicacion = await this.publicacionModel.findByIdAndUpdate(id,{activo:false},{new:true});

        return ResponseHelper.succes(deletedpublicacion);
    }

    /**
     * Restaurar rol eliminado
     */
    async restore(id: string) {
        const role = await this.publicacionModel.findById(id);

        if (!role){
            throw new NotFoundException('publicacion no encontrada');
        }

        const restoredRole = await this.publicacionModel.findByIdAndUpdate(id, { activo: true }, { new: true });
        return ResponseHelper.succes(restoredRole);
    }
}