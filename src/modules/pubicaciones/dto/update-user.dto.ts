import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-publicacion.dto';

export class UpdatePublicacionDto extends PartialType(CreatePublicacionDto) {}