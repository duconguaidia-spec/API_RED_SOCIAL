import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ComentarioDocument = Comentario & Document;

/**
 * Colleccion de comentarios
 */
@Schema({
    timestamps: {
        createdAt: 'fecha_creacion',
        updatedAt: 'fecha_modificacion',
    },
    collection: 'comentarios',
})
export class Comentario {

    @Prop({
        required: true,
    })
    contenido!: string;

    @Prop({
        type: Types.ObjectId,
        ref: 'User',
    })
    usuario_id!: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: 'Publicacion',
    })
    publicacion_id!: Types.ObjectId;

    @Prop({
        default: true,
    })
    activo!: boolean;
}

export const ComentarioSchema = SchemaFactory.createForClass(Comentario);