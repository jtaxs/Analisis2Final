// Esta clase define la estructura de una fila del reporte
export class LibroSalariosLineaDto {
  // Datos del Empleado
  empleadoId: number;
  nombreCompleto: string;
  dpi: string;
  igssAfiliacion: string | null; // Lo marcamos como nulo ya que no lo encontramos
  fechaIngreso: Date;
  puesto: string;

  // --- DEVENGOS (Ingresos) ---
  totalSueldoOrdinario: number;
  totalHorasExtra: number;
  totalBonificacionIncentivo: number;
  totalOtrasBonificaciones: number;
  totalAguinaldo: number;
  totalBono14: number;

  // --- DEDUCCIONES ---
  totalIgss: number;
  totalIsr: number;
  totalPrestamos: number;
  totalAnticipos: number;
  totalJudiciales: number;
  
  // --- TOTALES ---
  totalDevengado: number;
  totalDeducciones: number;
  totalLiquido: number;
}