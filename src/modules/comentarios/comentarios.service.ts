import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Comentario, ComentarioDocument } from './schemas/comentario.schema';
import { Model } from 'mongoose';
import { CreateComentarioDto } from "./dto/create-comentario.dto";
import { ResponseHelper } from "src/common/helpers/response.helper";
import { SearchComentarioDto } from "./dto/search-comentario.dto";
import { UpdateComentarioDto } from "./dto/update-comentario.dto";

@Injectable()
export class ComentariosService {
    constructor(
        @InjectModel(Comentario.name)
        private readonly comentarioModel: Model<ComentarioDocument>
    ) {}

    /**
     * Crear comentario
     */
    async create(dto: CreateComentarioDto) {
        const comentario = await this.comentarioModel.create(dto);
        return ResponseHelper.succes(comentario, 201);
    }

    /**
     * Consultar comentarios
     */
    async findAll(search: SearchComentarioDto) {
        const filter: any = { activo: true };

        if (search.contenido) {
            filter.contenido = {
                $regex: search.contenido,
                $options: 'i'
            };
        }

        // Filtro por publicacion
        if (search.publicacion_id) {
            filter.publicacion_id = search.publicacion_id;
        }

        // Filtro por usuario
        if (search.usuario_id) {
            filter.usuario_id = search.usuario_id;
        }

        const page = Number(search.page) || 1;
        const limit = Number(search.limit) || 500;

        const data = await this.comentarioModel
            .find(filter)
            .populate('usuario_id')
            .populate('publicacion_id')
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await this.comentarioModel.countDocuments(filter);

        return ResponseHelper.succes({ total, page, limit, data });
    }

    /**
     * Consultar comentario por id
     */
    async findOne(id: string) {
        const comentario = await this.comentarioModel
            .findById(id)
            .populate('usuario_id')
            .populate('publicacion_id');

        if (!comentario) {
            throw new NotFoundException('Comentario no encontrado');
        }

        return ResponseHelper.succes(comentario);
    }

    /**
     * Actualizar comentario
     */
    async update(id: string, dto: UpdateComentarioDto) {
        const comentario = await this.comentarioModel.findById(id);

        if (!comentario) {
            throw new NotFoundException('No se encontro el comentario');
        }

        const updatedComentario = await this.comentarioModel.findByIdAndUpdate(
            id, dto, { new: true }
        );

        return ResponseHelper.succes(updatedComentario);
    }

    /**
     * Soft delete
     */
    async remove(id: string) {
        const comentario = await this.comentarioModel.findById(id);

        if (!comentario) {
            throw new NotFoundException('Comentario no encontrado');
        }

        const deletedComentario = await this.comentarioModel.findByIdAndUpdate(
            id, { activo: false }, { new: true }
        );

        return ResponseHelper.succes(deletedComentario);
    }


    /**
     * Consulta eliminados logicamente
     */
    async findInactive() {
        const comentario = await this.comentarioModel.find({ activo: false });
        return ResponseHelper.succes(comentario);
    }

    /**
     * Actualizacion parcial
     */
    async partialUpdate(id: string, dto: UpdateComentarioDto) {
        const comentario = await this.comentarioModel.findById(id);

        if (!comentario) {
            throw new NotFoundException('comentario no encontrado');
        }

        const updatedcomentario = await this.comentarioModel.findByIdAndUpdate(id, { $set: dto }, { new: true });

        return ResponseHelper.succes(updatedcomentario);
    }
    
    /**
     * Restaurar eliminado
     */
    async restore(id: string) {
        const comentario = await this.comentarioModel.findById(id);

        if (!comentario){
            throw new NotFoundException('comentario no encontrado');
        }

        const restoredcomentario = await this.comentarioModel.findByIdAndUpdate(id, { activo: true }, { new: true });
        return ResponseHelper.succes(restoredcomentario);
    }
}