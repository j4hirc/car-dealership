import { Injectable, NotFoundException } from '@nestjs/common';
import { ComponentesCarro } from './interfaces/componentes_carro.interface';
import {v4 as uuid} from 'uuid'
import { createComponenteDto } from './dto/createCompontenteDto';
import { CarsService } from 'src/cars/cars.service';
import { Car } from 'src/cars/interfaces/car.interfaces';


@Injectable()
export class ComponentesCarroService {

private componentesCarro:ComponentesCarro[] = [];

constructor(
        private readonly carsService:CarsService
    ){}


findAll(){
    return this.componentesCarro;
}


findById(id:string){
    const componente = this.componentesCarro.find(componente => componente.idComponente === id);
       if (!componente) {
          throw new NotFoundException(`El componente con ID ${id} no fue encontrado`);
        }
        return componente;
}

createComponentes(idCar:string, createComponenteDto: createComponenteDto) {
    const car:Car = this.carsService.findOneId(idCar)
    console.log(car)

        const newComponentes: ComponentesCarro = {
            idComponente: uuid(),
            ...createComponenteDto,
            car:car
        };
        this.componentesCarro.push(newComponentes);
        return newComponentes; 
    }

updateCar(id:string, updateComponent:any){
    let componenteDB = this.findById(id)
    this.componentesCarro = this.componentesCarro.map(componente => {
            if (componente.idComponente === id) {
                componenteDB = { ...componenteDB, ...updateComponent, id};
                return componenteDB;
            }
            return componente;
        });
        return componenteDB;
}



 delete(id: string) {
        this.findById(id); 
        
        this.componentesCarro = this.componentesCarro.filter(componente => componente.idComponente !== id);
    }


}
