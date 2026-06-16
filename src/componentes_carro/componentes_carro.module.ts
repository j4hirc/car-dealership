import { Module } from '@nestjs/common';
import { ComponentesCarroController } from './componentes_carro.controller';
import { ComponentesCarroService } from './componentes_carro.service';
import { CarsService } from 'src/cars/cars.service';
import { CarsModule } from 'src/cars/cars.module';

@Module({
  imports: [CarsModule],
  controllers: [ComponentesCarroController],
  providers: [ComponentesCarroService]
})
export class ComponentesCarroModule {}
