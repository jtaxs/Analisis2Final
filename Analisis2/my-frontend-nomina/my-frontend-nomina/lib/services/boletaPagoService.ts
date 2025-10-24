// lib/services/boletaPagoService.ts
import api from '../api';

const BOLETA_PAGO_URL = '/boleta-pago';

// Define la estructura básica del DTO para el frontend
interface DetalleItem {
    concepto: string;
    monto: number;
    tipo: string;
}

interface BoletaPago {
    nominaId: number;
    periodoNombre: string;
    fechaCalculo: string;
    empleadoId: number;
    nombreCompleto: string;
    puesto: string;
    departamento: string;
    salarioBaseContrato: number;
    percepciones: DetalleItem[];
    totalPercepciones: number;
    deducciones: DetalleItem[];
    totalDeducciones: number;
    totalLiquido: number;
}

export const getBoletaPago = async (nominaId: number, contratoId: number): Promise<BoletaPago> => {
    try {
        const response = await api.get(`${BOLETA_PAGO_URL}/nomina/${nominaId}/contrato/${contratoId}`);
        return response.data;
    } catch (error) {
        console.error('Error al generar la boleta de pago:', error);
        throw error;
    }
};
