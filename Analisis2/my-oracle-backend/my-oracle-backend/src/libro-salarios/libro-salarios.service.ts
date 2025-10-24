import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LibroSalariosLineaDto } from './dto/libro-salarios-linea.dto';

// Importamos TODAS las entidades necesarias
import { NomNominaDetalle } from '../nom-nomina-detalle/entities/nom-nomina-detalle.entity';

@Injectable()
export class LibroSalariosService {
  constructor(
    @InjectRepository(NomNominaDetalle)
    private nominaDetalleRepo: Repository<NomNominaDetalle>,
  ) {}

  /**
   * Genera el reporte del Libro de Salarios para un año específico.
   * @param anio - El año (ej. 2024)
   */
  async getLibroSalarios(anio: number): Promise<LibroSalariosLineaDto[]> {

    const query = this.nominaDetalleRepo.createQueryBuilder('detalle')
      // --- JOINS ---
      .innerJoin('detalle.nomina', 'nomina')
      .innerJoin('nomina.periodoNomina', 'periodo')
      .innerJoin('detalle.contrato', 'contrato')
      .innerJoin('contrato.empleado', 'empleado')
      .innerJoin('contrato.puesto', 'puesto')
      .innerJoin('detalle.concepto', 'concepto')

      // --- SELECCIÓN DE DATOS ---
      .select('empleado.empEmpleadoId', 'empleadoId')
      .addSelect("empleado.empNombres || ' ' || empleado.empApellidos", "nombreCompleto")
      .addSelect('empleado.empDpi', 'dpi')
      .addSelect('contrato.conFechaInicio', 'fechaIngreso')
      .addSelect('puesto.pueNombre', 'puesto')
      .addSelect('NULL', 'igssAfiliacion')

      // =========================================================================
      // --- PIVOT CON SUM(CASE...) - USANDO LOS CÓDIGOS DE TU CAPTURA ---
      // =========================================================================
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'SALARIO_BASE' THEN detalle.nodMontoTotal ELSE 0 END)", "totalSueldoOrdinario")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'HORAS_EXTRA' THEN detalle.nodMontoTotal ELSE 0 END)", "totalHorasExtra")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'BONIF_DECRETO' THEN detalle.nodMontoTotal ELSE 0 END)", "totalBonificacionIncentivo")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'COMISIONES' THEN detalle.nodMontoTotal ELSE 0 END)", "totalOtrasBonificaciones")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'AGUINALDO' THEN detalle.nodMontoTotal ELSE 0 END)", "totalAguinaldo")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'BONO_14' THEN detalle.nodMontoTotal ELSE 0 END)", "totalBono14")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'IGSS_LABORAL' THEN detalle.nodMontoTotal ELSE 0 END)", "totalIgss")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'ISR_RETENCION' THEN detalle.nodMontoTotal ELSE 0 END)", "totalIsr")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'PRESTAMO' THEN detalle.nodMontoTotal ELSE 0 END)", "totalPrestamos")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'ANTICIPO' THEN detalle.nodMontoTotal ELSE 0 END)", "totalAnticipos")
      .addSelect("SUM(CASE WHEN concepto.cncCodigo = 'JUDICIAL' THEN detalle.nodMontoTotal ELSE 0 END)", "totalJudiciales")

      // --- TOTALES ---
      .addSelect("SUM(CASE WHEN concepto.cncTipo = 'PERCEPCION' THEN detalle.nodMontoTotal ELSE 0 END)", "totalDevengado")
      .addSelect("SUM(CASE WHEN concepto.cncTipo = 'DEDUCCION' THEN detalle.nodMontoTotal ELSE 0 END)", "totalDeducciones")
      .addSelect("SUM(CASE WHEN concepto.cncTipo = 'PERCEPCION' THEN detalle.nodMontoTotal WHEN concepto.cncTipo = 'DEDUCCION' THEN detalle.nodMontoTotal * -1 ELSE 0 END)", "totalLiquido")
      // =========================================================================

      // --- FILTRO Y GRUPO ---
      .where('EXTRACT(YEAR FROM periodo.pnoFechaFin) = :anio', { anio })
      .groupBy(
        "empleado.empEmpleadoId, empleado.empNombres, empleado.empApellidos, empleado.empDpi, contrato.conFechaInicio, puesto.pueNombre"
      )
      .orderBy("empleado.empNombres, empleado.empApellidos");

    const resultados = await query.getRawMany();

    // Parsear los strings a números
    const libroSalarios: LibroSalariosLineaDto[] = resultados.map(r => {
      return {
        ...r,
        totalSueldoOrdinario: parseFloat(r.totalSueldoOrdinario) || 0,
        totalHorasExtra: parseFloat(r.totalHorasExtra) || 0,
        totalBonificacionIncentivo: parseFloat(r.totalBonificacionIncentivo) || 0,
        totalOtrasBonificaciones: parseFloat(r.totalOtrasBonificaciones) || 0,
        totalAguinaldo: parseFloat(r.totalAguinaldo) || 0,
        totalBono14: parseFloat(r.totalBono14) || 0,
        totalIgss: parseFloat(r.totalIgss) || 0,
        totalIsr: parseFloat(r.totalIsr) || 0,
        totalPrestamos: parseFloat(r.totalPrestamos) || 0,
        totalAnticipos: parseFloat(r.totalAnticipos) || 0,
        totalJudiciales: parseFloat(r.totalJudiciales) || 0,
        totalDevengado: parseFloat(r.totalDevengado) || 0,
        totalDeducciones: parseFloat(r.totalDeducciones) || 0,
        totalLiquido: parseFloat(r.totalLiquido) || 0,
      };
    });

    return libroSalarios;
  }
}

