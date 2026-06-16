import { PartialType } from '@nestjs/mapped-types';
import { CreateClienteDto } from './create-cliente.dto';
import { IsString, MinLength } from 'class-validator';

export class UpdateClienteDto extends PartialType(CreateClienteDto) {
    @IsString({message: "El nombre debe ser cadena de texto valida"})
        @MinLength(1)
        name: string;


        @MinLength(10)
        telefono: string;

        @IsString({message: "El ruc debe ser cadena de texto valida"})
        @MinLength(1)
        ruc: string;
        

      
        @MinLength(1)
        direccion: string;


        @MinLength(1)
        correo: string;
}
