import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { ComponentesCarroService } from './componentes_carro.service';
import { createComponenteDto } from './dto/createCompontenteDto';

@Controller('componentes-carro')
export class ComponentesCarroController {

     constructor(
            private readonly componentesService:ComponentesCarroService
        ){}


        @Get()
        getAll(){
           return this.componentesService.findAll();
        }


        @Get(':id')
        getById(@Param('id', ParseUUIDPipe) id:string){
           return this.componentesService.findById(id);
        }


        @Post(':idCar')
        createCars(@Param('idCar', ParseUUIDPipe) idCar:string, @Body()  createComponenteDto: createComponenteDto){
           return this.componentesService.createComponentes(idCar,createComponenteDto);
        }

        @Patch(':id')
        updateCar(@Param('id', ParseUUIDPipe) id:string, @Body() updateCar:createComponenteDto){
           return this.componentesService.updateCar(id,updateCar);
        }

        @Delete(':id')
        deleteById(@Param('id', ParseUUIDPipe) id:string){
           return this.componentesService.delete(id);
        }





    

}
