import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import { Marca } from './entities/marca.entity';
import { v4 as uuid } from 'uuid';

@Injectable()
export class MarcasService {

  private marcas: Marca[] = [
    {
      id: uuid(),
      name: 'toyota',
      createdAt: new Date().getTime()
    }
  ];

  create(createMarcaDto: CreateMarcaDto) {
    const marca: Marca = {
      id: uuid(),
      name: createMarcaDto.name,
      createdAt: new Date().getTime()
    };

    this.marcas.push(marca);
    return marca;
  }

  findAll() {
    return this.marcas;
  }

  findOne(id: string) {
    const marca = this.marcas.find(marca => marca.id === id);
    if (!marca) {
      throw new NotFoundException(`La marca con el ID ${id} no fue encontrada`);
    } 

    return marca;
  }

  update(id: string, updateMarcaDto: UpdateMarcaDto) {
    let marcaDB = this.findOne(id);

    this.marcas = this.marcas.map(marca => {
      if (marca.id === id) {
        marcaDB = {
          ...marcaDB,
          ...updateMarcaDto,
          updatedAt: new Date().getTime()
        };
        return marcaDB;
      }
      return marca;
    });
    
    return marcaDB;
  }

  remove(id: string) { 
    return `This action removes a #${id} marca`;
  }
}