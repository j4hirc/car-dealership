import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { VendedorModule } from './vendedor/vendedor.module';
import { ComponentesCarroModule } from './componentes_carro/componentes_carro.module';
import { MarcasModule } from './marcas/marcas.module';
import { ClientesModule } from './clientes/clientes.module';


@Module({
  imports: [CarsModule, VendedorModule, ComponentesCarroModule, MarcasModule, ClientesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
