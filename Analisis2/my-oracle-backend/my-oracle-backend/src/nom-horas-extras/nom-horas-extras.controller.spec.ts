import { Test, TestingModule } from '@nestjs/testing';
import { NomHorasExtrasController } from './nom-horas-extras.controller';
import { NomHorasExtrasService } from './nom-horas-extras.service';

describe('NomHorasExtrasController', () => {
  let controller: NomHorasExtrasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NomHorasExtrasController],
      providers: [NomHorasExtrasService],
    }).compile();

    controller = module.get<NomHorasExtrasController>(NomHorasExtrasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
