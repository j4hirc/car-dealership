import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { Cliente } from './entities/cliente.entity';
import { v4 as uuid} from 'uuid';

@Injectable()
export class ClientesService {


   private clientes: Cliente[] = [
      {
        id: uuid(),
        name: 'Luis',
        telefono:'0992010995',
        ruc:'3423424242423',
        direccion:'cuenca',
        correo:'luis@gmail.com'
      }
    ];


  create(createClienteDto: CreateClienteDto) {
    const cliente: Cliente = {
          id: uuid(),
          name: createClienteDto.name,
          telefono: createClienteDto.telefono,
          ruc: createClienteDto.ruc,
          direccion: createClienteDto.direccion,
          correo: createClienteDto.correo
        };
    
        this.clientes.push(cliente);
        return cliente;
  }

  findAll() {
    return this.clientes;
  }

  findOne(id: string) {
    const cliente = this.clientes.find(cliente => cliente.id === id);
        if (!cliente) {
          throw new NotFoundException(`El cliente con el ID ${id} no fue encontrado`);
        } 

        return cliente;
  }

  update(id: string, updateClienteDto: UpdateClienteDto) {
     let clienteDB = this.findOne(id);

    this.clientes = this.clientes.map(cliente => {
      if (cliente.id === id) {
        clienteDB = {
          ...clienteDB,
          ...updateClienteDto,
        };
        return clienteDB;
      }
      return cliente;
    });
    
    return clienteDB;
  }

  remove(id: string) {
    return `This action removes a #${id} cliente`;
  }
}
