import { Test, TestingModule } from '@nestjs/testing';
import { ComponentesCarroService } from './componentes_carro.service';

describe('ComponentesCarroService', () => {
  let service: ComponentesCarroService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ComponentesCarroService],
    }).compile();

    service = module.get<ComponentesCarroService>(ComponentesCarroService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
