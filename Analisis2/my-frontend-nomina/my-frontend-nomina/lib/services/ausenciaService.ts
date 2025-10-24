// lib/services/ausenciaService.ts
import api from '../api';

const AUSENCIA_URL = '/nom-ausencia';

export const getAusencias = async () => {
  const response = await api.get(AUSENCIA_URL);
  return response.data;
};

export const createAusencia = async (data: any) => {
  // P8: Este endpoint incluye la validación de traslape en el backend
  const response = await api.post(AUSENCIA_URL, data);
  return response.data;
};

export const updateAusencia = async (id: number, data: any) => {
  const response = await api.patch(`${AUSENCIA_URL}/${id}`, data);
  return response.data;
};

export const deleteAusencia = async (id: number) => {
  const response = await api.delete(`${AUSENCIA_URL}/${id}`);
  return response.data;
};

// P2: Reporte de Ausencias Mensuales
export const getResumenMensual = async (anio: number, mes: number) => {
  const response = await api.get(`${AUSENCIA_URL}/reporte/mensual`, {
    params: { anio, mes },
  });
  return response.data;
};
