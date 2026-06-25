import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ReaccionDocument = Reaccion & Document;

/**
 * Colleccion de reacciones
 */
@Schema({
    timestamps: {
        createdAt: 'fecha_creacion',
        updatedAt: 'fecha_modificacion',
    },
    collection: 'reacciones',
})
export class Reaccion {

    @Prop({
        required: true,
        enum: ['like', 'love', 'haha', 'wow', 'sad', 'angry'],
    })
    tipo_reaccion!: string;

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

export const ReaccionSchema = SchemaFactory.createForClass(Reaccion);