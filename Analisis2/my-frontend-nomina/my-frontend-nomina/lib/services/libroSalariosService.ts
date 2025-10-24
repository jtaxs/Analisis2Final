// lib/services/libroSalariosService.ts
import api from '../api';

const LIBRO_SALARIOS_URL = '/libro-salarios';

// Define la interfaz de los datos que devuelve el reporte (DTO)
interface LibroSalariosLinea {
  empleadoId: number;
  nombreCompleto: string;
  dpi: string;
  igssAfiliacion: string | null;
  fechaIngreso: string; // La fecha viene como string del backend
  puesto: string;
  totalSueldoOrdinario: number;
  totalHorasExtra: number;
  totalBonificacionIncentivo: number;
  totalOtrasBonificaciones: number;
  totalAguinaldo: number;
  totalBono14: number;
  totalIgss: number;
  totalIsr: number;
  totalPrestamos: number;
  totalAnticipos: number;
  totalJudiciales: number;
  totalDevengado: number;
  totalDeducciones: number;
  totalLiquido: number;
}

export const getLibroSalarios = async (anio: number): Promise<LibroSalariosLinea[]> => {
  try {
    const response = await api.get(`${LIBRO_SALARIOS_URL}/${anio}`);
    return response.data;
  } catch (error) {
    console.error(`Error al generar el Libro de Salarios para el año ${anio}:`, error);
    throw error;
  }
};
