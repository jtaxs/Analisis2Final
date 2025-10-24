// src/app.module.ts

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';

// --- SUBSCRIBER Y ENTIDADES ---
import { AuditSubscriber } from './subscribers/audit.subscriber'; // <-- Importa el Subscriber
// Importar todas las Entidades a Auditar y/o usar en el QueryBuilder
import { NomDepartamento } from './nom-departamento/entities/nom-departamento.entity';
import { NomPuesto } from './nom-puesto/entities/nom-puesto.entity';
import { NomTipoContrato } from './nom-tipo-contrato/entities/nom-tipo-contrato.entity';
import { NomEmpleado } from './nom-empleado/entities/nom-empleado.entity';
import { NomContrato } from './nom-contrato/entities/nom-contrato.entity';
import { NomPeriodoNomina } from './nom-periodo-nomina/entities/nom-periodo-nomina.entity';
import { NomConcepto } from './nom-concepto/entities/nom-concepto.entity';
import { NomNomina } from './nom-nomina/entities/nom-nomina.entity';

// --- MÓDULOS DE CRUD Y LÓGICA ---
import { NomDepartamentoModule } from './nom-departamento/nom-departamento.module';
import { NomPuestoModule } from './nom-puesto/nom-puesto.module';
import { NomTipoContratoModule } from './nom-tipo-contrato/nom-tipo-contrato.module';
import { NomPeriodicidadModule } from './nom-periodicidad/nom-periodicidad.module';
import { NomBancoModule } from './nom-banco/nom-banco.module';
import { NomJornadaModule } from './nom-jornada/nom-jornada.module';
import { NomEmpleadoModule } from './nom-empleado/nom-empleado.module';
import { NomEmpleadoContactoModule } from './nom-empleado-contacto/nom-empleado-contacto.module';
import { NomEmpleadoCuentaModule } from './nom-empleado-cuenta/nom-empleado-cuenta.module';
import { NomContratoModule } from './nom-contrato/nom-contrato.module';
import { NomSalarioHistModule } from './nom-salario-hist/nom-salario-hist.module';
import { NomIgssParamModule } from './nom-igss-param/nom-igss-param.module';
import { NomIsrTablaModule } from './nom-isr-tabla/nom-isr-tabla.module';
import { NomConceptoModule } from './nom-concepto/nom-concepto.module';
import { NomPeriodoNominaModule } from './nom-periodo-nomina/nom-periodo-nomina.module';
import { NomNominaModule } from './nom-nomina/nom-nomina.module';
import { NomNominaDetalleModule } from './nom-nomina-detalle/nom-nomina-detalle.module';
import { NomHorasExtraModule } from './nom-horas-extra/nom-horas-extra.module'; // <-- Se usa este
import { NomAusenciaModule } from './nom-ausencia/nom-ausencia.module';
import { NomVacacionModule } from './nom-vacacion/nom-vacacion.module';
import { NomPrestamoModule } from './nom-prestamo/nom-prestamo.module';
import { NomPrestamoCuotaModule } from './nom-prestamo-cuota/nom-prestamo-cuota.module';
import { NomBonoModule } from './nom-bono/nom-bono.module';
import { NomLiquidacionModule } from './nom-liquidacion/nom-liquidacion.module';
import { NomAuditLogModule } from './nom-audit-log/nom-audit-log.module';
import { LibroSalariosModule } from './libro-salarios/libro-salarios.module';
import { BoletaPagoModule } from './boleta-pago/boleta-pago.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'oracle',
      host: 'localhost',
      port: 1521,
      sid: 'xe', // Asumo 'xe' o 'orcl' según tu configuración anterior, lo dejo en 'xe' por consistencia
      username: 'NOMINA_GT',
      password: '123456',
      // Esto asegura que TypeORM detecte todas las entidades, incluyendo las usadas por el Subscriber
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false,
    }),
    
    // Módulos CRUD y de Lógica
    NomDepartamentoModule,
    NomPuestoModule,
    NomTipoContratoModule,
    NomPeriodicidadModule,
    NomBancoModule,
    NomJornadaModule,
    NomEmpleadoModule,
    NomEmpleadoContactoModule,
    NomEmpleadoCuentaModule,
    NomContratoModule,
    NomSalarioHistModule,
    NomIgssParamModule,
    NomIsrTablaModule,
    NomConceptoModule,
    NomPeriodoNominaModule,
    NomNominaModule,
    NomNominaDetalleModule,
    NomHorasExtraModule, // <-- Se usa la versión singular
    NomAusenciaModule,
    NomVacacionModule,
    NomPrestamoModule,
    NomPrestamoCuotaModule,
    NomBonoModule,
    NomLiquidacionModule,
    NomAuditLogModule,
    LibroSalariosModule,
    BoletaPagoModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    AuditSubscriber, // <-- Agregado para la Auditoría Automática
  ],
})
export class AppModule {}