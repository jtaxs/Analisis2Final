// lib/services/prestamoCuotaService.ts
import api from '../api';

const PRESTAMO_CUOTA_URL = '/nom-prestamo-cuota';

export const getPrestamosCuota = async () => {
  const response = await api.get(PRESTAMO_CUOTA_URL);
  return response.data;
};

export const createPrestamoCuota = async (data: any) => {
  const response = await api.post(PRESTAMO_CUOTA_URL, data);
  return response.data;
};

export const updatePrestamoCuota = async (id: number, data: any) => {
  const response = await api.patch(`${PRESTAMO_CUOTA_URL}/${id}`, data);
  return response.data;
};

export const deletePrestamoCuota = async (id: number) => {
  const response = await api.delete(`${PRESTAMO_CUOTA_URL}/${id}`);
  return response.data;
};
