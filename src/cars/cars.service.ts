import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interfaces';
import {v4 as uuid} from 'uuid'
import { CreateCarDto } from './dto/CreateCarDto';

@Injectable()
export class CarsService {

carros:Car[] = [{
    id: uuid(),
    brand:'toyota',
    model:'KUV 100'
},
{
    id: uuid(),
    brand:'Tesla',
    model:'dx 3'
},
{
    id: uuid(),
    brand:'Honda',
    model:'X34'
}];



findAll(){
    return this.carros;
}

findOneId(id:string){
    const carro = this.carros.find(carro => carro.id === id);
   if (!carro) {
      throw new NotFoundException(`El carro con ID ${id} no fue encontrado`);
    }
    return carro;
}

createCars(createCarDto: CreateCarDto) {
        const newCars: Car = {
            id: uuid(),
            ...createCarDto
        };
        this.carros.push(newCars);
        return newCars; 
    }

    

update(id: string, updateCarDto: any) {
        let carDB = this.findOneId(id);

        this.carros = this.carros.map(carro => {
            if (carro.id === id) {
                carDB = { ...carDB, ...updateCarDto, id };
                return carDB;
            }
            return carro;
        });

        return carDB; 
    }

    delete(id: string) {
        this.findOneId(id); 
        
        this.carros = this.carros.filter(carro => carro.id !== id);
    }



}
