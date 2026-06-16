import { IsString } from "class-validator";

export class createComponenteDto{

     @IsString({message:"El motor no puede estar vacio"})
     readonly motor: string = "";
     
     @IsString({message:"El color no puede estar vacio"})
     readonly color: string = "";


}