import { Test, TestingModule } from '@nestjs/testing';
import { BoletaPagoService } from './boleta-pago.service';

describe('BoletaPagoService', () => {
  let service: BoletaPagoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BoletaPagoService],
    }).compile();

    service = module.get<BoletaPagoService>(BoletaPagoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
