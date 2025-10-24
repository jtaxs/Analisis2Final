// src/boleta-pago/boleta-pago.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BoletaPagoService } from './boleta-pago.service';
import { BoletaPagoController } from './boleta-pago.controller';

// Importa TODAS las entidades necesarias para la consulta
import { NomNominaDetalle } from '../nom-nomina-detalle/entities/nom-nomina-detalle.entity';
import { NomContrato } from '../nom-contrato/entities/nom-contrato.entity';
import { NomEmpleado } from '../nom-empleado/entities/nom-empleado.entity';
import { NomPuesto } from '../nom-puesto/entities/nom-puesto.entity';
import { NomDepartamento } from '../nom-departamento/entities/nom-departamento.entity';
import { NomNomina } from '../nom-nomina/entities/nom-nomina.entity';
import { NomPeriodoNomina } from '../nom-periodo-nomina/entities/nom-periodo-nomina.entity';
import { NomConcepto } from '../nom-concepto/entities/nom-concepto.entity'; // Necesario para filtrar percepciones/deducciones

@Module({
  imports: [
    TypeOrmModule.forFeature([
      NomNominaDetalle, 
      NomContrato, 
      NomEmpleado,
      NomPuesto,
      NomDepartamento,
      NomNomina,
      NomPeriodoNomina,
      NomConcepto // Agregado para acceder a los tipos
    ]),
  ],
  controllers: [BoletaPagoController],
  providers: [BoletaPagoService],
})
export class BoletaPagoModule {}