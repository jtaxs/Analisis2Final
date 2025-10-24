import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NomAusenciaService } from './nom-ausencia.service';
import { NomAusenciaController } from './nom-ausencia.controller';
import { NomAusencia } from './entities/nom-ausencia.entity';
import { NomContrato } from '../nom-contrato/entities/nom-contrato.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      NomAusencia, 
      NomContrato
    ])
  ],
  controllers: [NomAusenciaController],
  providers: [NomAusenciaService],
})
export class NomAusenciaModule {}