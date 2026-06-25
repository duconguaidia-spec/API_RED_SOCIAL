import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Reaccion, ReaccionDocument } from './schemas/reaccion.schema';
import { Model } from 'mongoose';
import { CreateReaccionDto } from "./dto/create-reaccion.dto";
import { ResponseHelper } from "src/common/helpers/response.helper";
import { SearchReaccionDto } from "./dto/search-reaccion.dto";
import { UpdateReaccionDto } from "./dto/update-reaccion.dto";

@Injectable()
export class ReaccionesService {
    constructor(
        @InjectModel(Reaccion.name)
        private readonly reaccionModel: Model<ReaccionDocument>
    ) {}

    /**
     * Crear reaccion
     */
    async create(dto: CreateReaccionDto) {
        const reaccion = await this.reaccionModel.create(dto);
        return ResponseHelper.succes(reaccion, 201);
    }

    /**
     * Consultar reacciones
     */
    async findAll(search: SearchReaccionDto) {
        const filter: any = { activo: true };

        if (search.tipo_reaccion) {
            filter.tipo_reaccion = search.tipo_reaccion;
        }

        if (search.publicacion_id) {
            filter.publicacion_id = search.publicacion_id;
        }

        if (search.usuario_id) {
            filter.usuario_id = search.usuario_id;
        }

        const page = Number(search.page) || 1;
        const limit = Number(search.limit) || 500;

        const data = await this.reaccionModel
            .find(filter)
            .populate('usuario_id')
            .populate('publicacion_id')
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await this.reaccionModel.countDocuments(filter);

        return ResponseHelper.succes({ total, page, limit, data });
    }

    /**
     * Consultar reaccion por id
     */
    async findOne(id: string) {
        const reaccion = await this.reaccionModel
            .findById(id)
            .populate('usuario_id')
            .populate('publicacion_id');

        if (!reaccion) {
            throw new NotFoundException('Reaccion no encontrada');
        }

        return ResponseHelper.succes(reaccion);
    }

    /**
     * Actualizar reaccion
     */
    async update(id: string, dto: UpdateReaccionDto) {
        const reaccion = await this.reaccionModel.findById(id);

        if (!reaccion) {
            throw new NotFoundException('No se encontro la reaccion');
        }

        const updatedReaccion = await this.reaccionModel.findByIdAndUpdate(
            id, dto, { new: true }
        );

        return ResponseHelper.succes(updatedReaccion);
    }

    /**
     * Soft delete
     */
    async remove(id: string) {
        const reaccion = await this.reaccionModel.findById(id);

        if (!reaccion) {
            throw new NotFoundException('Reaccion no encontrada');
        }

        const deletedReaccion = await this.reaccionModel.findByIdAndUpdate(
            id, { activo: false }, { new: true }
        );

        return ResponseHelper.succes(deletedReaccion);
    }

    /**
     * Consulta eliminados logicamente
     */
    async findInactive() {
        const reaccion = await this.reaccionModel.find({ activo: false });
        return ResponseHelper.succes(reaccion);
    }

    /**
     * Actualizacion parcial
     */
    async partialUpdate(id: string, dto: UpdateReaccionDto) {
        const reaccion = await this.reaccionModel.findById(id);

        if (!reaccion) {
            throw new NotFoundException('reaccion no encontrado');
        }

        const updatedreaccion = await this.reaccionModel.findByIdAndUpdate(id, { $set: dto }, { new: true });

        return ResponseHelper.succes(updatedreaccion);
    }
    
    /**
     * Restaurar eliminado
     */
    async restore(id: string) {
        const reaccion = await this.reaccionModel.findById(id);

        if (!reaccion){
            throw new NotFoundException('reaccion no encontrado');
        }

        const restoredreaccion = await this.reaccionModel.findByIdAndUpdate(id, { activo: true }, { new: true });
        return ResponseHelper.succes(reaccion);
    }
}