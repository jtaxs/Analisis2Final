import { Test, TestingModule } from '@nestjs/testing';
import { LibroSalariosController } from './libro-salarios.controller';

describe('LibroSalariosController', () => {
  let controller: LibroSalariosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LibroSalariosController],
    }).compile();

    controller = module.get<LibroSalariosController>(LibroSalariosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
