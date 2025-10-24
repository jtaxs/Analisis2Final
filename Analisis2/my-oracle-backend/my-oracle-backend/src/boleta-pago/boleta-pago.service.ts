// src/boleta-pago/boleta-pago.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BoletaPagoDto } from './dto/boleta-pago-dto';
import { NomNominaDetalle } from '../nom-nomina-detalle/entities/nom-nomina-detalle.entity';

@Injectable()
export class BoletaPagoService {
  constructor(
    @InjectRepository(NomNominaDetalle)
    private nominaDetalleRepo: Repository<NomNominaDetalle>,
  ) {}

  async getBoletaPago(nominaId: number, contratoId: number): Promise<BoletaPagoDto> {
    
    // 1. Obtener todos los detalles de la nómina para el contrato específico
    // Usamos find() con las relaciones necesarias para evitar múltiples consultas manuales.
    const detalles = await this.nominaDetalleRepo.find({
      where: {
        nomNominaId: nominaId,
        conContratoId: contratoId,
      },
      relations: [
        'nomina',
        'nomina.periodoNomina',
        'contrato',
        'contrato.empleado',
        'contrato.puesto',
        'contrato.departamento',
        'concepto'
      ],
      order: {
        cncConceptoId: 'ASC',
      }
    });

    if (!detalles || detalles.length === 0) {
      throw new NotFoundException(`No se encontraron detalles de nómina para la Nomina ID ${nominaId} y Contrato ID ${contratoId}.`);
    }

    // El primer detalle contiene toda la información de encabezado de contrato/nómina
    const encabezado = detalles[0];
    const empleado = encabezado.contrato.empleado;
    const contrato = encabezado.contrato;
    const nomina = encabezado.nomina;
    const periodo = nomina.periodoNomina;

    // 2. Procesar y Consolidar los detalles
    const percepciones = detalles
      .filter(d => d.concepto.cncTipo === 'PERCEPCION' || d.concepto.cncTipo === 'APORTE_PATRONAL') // Se incluyen aportes patronales si es necesario en la boleta
      .map(d => ({
        concepto: d.concepto.cncNombre,
        monto: d.nodMontoTotal,
        tipo: d.concepto.cncTipo,
      }));
      
    const deducciones = detalles
      .filter(d => d.concepto.cncTipo === 'DEDUCCION')
      .map(d => ({
        concepto: d.concepto.cncNombre,
        monto: d.nodMontoTotal,
        tipo: d.concepto.cncTipo,
      }));
      
    // Sumatorias (se usa reduce para totalizar)
    const totalPercepciones = percepciones.reduce((sum, item) => sum + item.monto, 0);
    const totalDeducciones = deducciones.reduce((sum, item) => sum + item.monto, 0);
    const totalLiquido = totalPercepciones - totalDeducciones;

    // 3. Mapear al DTO final
    const boleta: BoletaPagoDto = {
      nominaId: nominaId,
      periodoNombre: `${periodo.pnoAnio}-${periodo.pnoNumero} (${periodo.pnoEstado})`,
      fechaCalculo: nomina.nomFechaCalculo,
      
      empleadoId: empleado.empEmpleadoId,
      nombreCompleto: `${empleado.empNombres} ${empleado.empApellidos}`,
      puesto: contrato.puesto.pueNombre,
      departamento: contrato.departamento.depNombre,
      salarioBaseContrato: contrato.conSalarioBase,
      
      percepciones,
      totalPercepciones: parseFloat(totalPercepciones.toFixed(2)),
      
      deducciones,
      totalDeducciones: parseFloat(totalDeducciones.toFixed(2)),
      
      totalLiquido: parseFloat(totalLiquido.toFixed(2)),
    };

    return boleta;
  }
}