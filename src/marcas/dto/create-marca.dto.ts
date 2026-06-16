import { IsString, MinLength } from "class-validator";

export class CreateMarcaDto {

    @IsString({message: "La marca debe ser cadena de texto valida"})
    @MinLength(1)
    name: string;

}
