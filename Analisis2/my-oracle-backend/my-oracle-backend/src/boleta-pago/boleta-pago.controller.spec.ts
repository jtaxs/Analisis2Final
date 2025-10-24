import { Test, TestingModule } from '@nestjs/testing';
import { BoletaPagoController } from './boleta-pago.controller';
import { BoletaPagoService } from './boleta-pago.service';

describe('BoletaPagoController', () => {
  let controller: BoletaPagoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BoletaPagoController],
      providers: [BoletaPagoService],
    }).compile();

    controller = module.get<BoletaPagoController>(BoletaPagoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
