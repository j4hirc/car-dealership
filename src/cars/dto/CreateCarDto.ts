import { IsString, MinLength } from "class-validator";

export class CreateCarDto{

    @IsString({message: "La marca debe ser cadena de texto valida"})
    readonly brand: string = "";

    @IsString({message: "El modelo debe ser cadena de texto valida"})
    @MinLength(3)
    readonly model: string = "";


}