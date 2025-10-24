import { Module } from '@nestjs/common';
import { LibroSalariosService } from './libro-salarios.service';
import { LibroSalariosController } from './libro-salarios.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

// Importa TODAS las entidades que usa el QueryBuilder
import { NomNominaDetalle } from '../nom-nomina-detalle/entities/nom-nomina-detalle.entity';
import { NomEmpleado } from '../nom-empleado/entities/nom-empleado.entity';
import { NomPeriodoNomina } from '../nom-periodo-nomina/entities/nom-periodo-nomina.entity';
import { NomPuesto } from '../nom-puesto/entities/nom-puesto.entity';
import { NomContrato } from '../nom-contrato/entities/nom-contrato.entity';
import { NomConcepto } from '../nom-concepto/entities/nom-concepto.entity';
import { NomNomina } from '../nom-nomina/entities/nom-nomina.entity';

@Module({
  imports: [
    // Conecta el módulo con todas las tablas necesarias
    TypeOrmModule.forFeature([
      NomNominaDetalle, 
      NomEmpleado, 
      NomPeriodoNomina,
      NomPuesto,
      NomContrato,
      NomConcepto,
      NomNomina,
    ]),
  ],
  controllers: [LibroSalariosController],
  providers: [LibroSalariosService],
})
export class LibroSalariosModule {}