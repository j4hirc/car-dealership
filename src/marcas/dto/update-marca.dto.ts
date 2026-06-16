import { PartialType } from '@nestjs/mapped-types';
import { CreateMarcaDto } from './create-marca.dto';
import { IsString, MinLength } from 'class-validator';

export class UpdateMarcaDto extends PartialType(CreateMarcaDto) {

    @IsString({message: "La marca debe ser cadena de texto valida"})
    @MinLength(1)
    name: string;
}
