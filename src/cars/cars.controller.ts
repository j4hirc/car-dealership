import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/CreateCarDto';

@Controller('cars') 
export class CarsController {

    constructor(
        private readonly carsService:CarsService
    ){}



@Get()
getAllCars(){
    return this.carsService.findAll();
}

@Get(':id')
getCarById(@Param('id', ParseUUIDPipe) id:string){

    console.log({id})    
    return  this.carsService.findOneId(id)
}

@Post()
@UsePipes(ValidationPipe)
createCar(@Body() createCarDto: CreateCarDto){
    return this.carsService.createCars(createCarDto);
}

@Patch(':id')
    updateCar(
        @Param('id', ParseUUIDPipe) id: string, 
        @Body() updateCarDto: any 
    ) {
        return this.carsService.update(id, updateCarDto);
    }

    

    @Delete(':id')
    deleteCar(@Param('id', ParseUUIDPipe) id: string) { 
        this.carsService.delete(id);
        return {
            method: 'delete',
            message: `El carro con id ${id} fue eliminado exitosamente`
        };
    }





}
