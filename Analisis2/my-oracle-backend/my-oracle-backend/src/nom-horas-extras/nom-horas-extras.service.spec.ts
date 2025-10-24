import { Test, TestingModule } from '@nestjs/testing';
import { NomHorasExtrasService } from './nom-horas-extras.service';

describe('NomHorasExtrasService', () => {
  let service: NomHorasExtrasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NomHorasExtrasService],
    }).compile();

    service = module.get<NomHorasExtrasService>(NomHorasExtrasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
