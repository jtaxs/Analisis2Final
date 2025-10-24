// lib/services/prestamoService.ts
import api from '../api';

const PRESTAMO_URL = '/nom-prestamo';

export const getPrestamos = async () => {
  const response = await api.get(PRESTAMO_URL);
  return response.data;
};

export const createPrestamo = async (data: any) => {
  const response = await api.post(PRESTAMO_URL, data);
  return response.data;
};

export const updatePrestamo = async (id: number, data: any) => {
  const response = await api.patch(`${PRESTAMO_URL}/${id}`, data);
  return response.data;
};

export const deletePrestamo = async (id: number) => {
  const response = await api.delete(`${PRESTAMO_URL}/${id}`);
  return response.data;
};
