import { MongooseModule } from "@nestjs/mongoose";
import { Publicacion, PublicacionSchema } from "./schemas/publicacion.schema";
import { Module } from "@nestjs/common";
import { PublicacionesController } from "./publicaciones.controller";
import { PublicacionesService } from "./publicaciones.service";

@Module({

    controllers: [PublicacionesController],
    providers: [PublicacionesService],
    imports:[
    MongooseModule.forFeature ([
        {
            name:Publicacion.name,
            schema:PublicacionSchema
        },
    ])
]
})
export class PublicacionModule{}

