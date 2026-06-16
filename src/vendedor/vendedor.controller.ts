import { Controller, Get } from '@nestjs/common';

@Controller('vendedor')
export class VendedorController {


@Get()
getVendedores(){
    return['juan', 'Daniela', 'Marcos', 'Carlos']
}


}
