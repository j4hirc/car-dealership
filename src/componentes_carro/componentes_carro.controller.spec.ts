import { Test, TestingModule } from '@nestjs/testing';
import { ComponentesCarroController } from './componentes_carro.controller';

describe('ComponentesCarroController', () => {
  let controller: ComponentesCarroController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ComponentesCarroController],
    }).compile();

    controller = module.get<ComponentesCarroController>(ComponentesCarroController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
