// src/boleta-pago/dto/boleta-pago-dto.ts

export class BoletaPagoDto {
  // Datos de Encabezado
  nominaId: number;
  periodoNombre: string; // Ej: Quincena 1 de Mayo
  fechaCalculo: Date;
  
  // Datos del Empleado y Contrato
  empleadoId: number;
  nombreCompleto: string;
  puesto: string;
  departamento: string;
  salarioBaseContrato: number;
  
  // Percepciones (Ingresos)
  percepciones: {
    concepto: string;
    monto: number;
    tipo: string;
  }[];
  totalPercepciones: number;

  // Deducciones
  deducciones: {
    concepto: string;
    monto: number;
    tipo: string;
  }[];
  totalDeducciones: number;

  // Totales
  totalLiquido: number;
}
