// lib/services/vacacionService.ts
import api from '../api';

const VACACION_URL = '/nom-vacacion';

export const getVacaciones = async () => {
  const response = await api.get(VACACION_URL);
  return response.data;
};

export const createVacacion = async (data: any) => {
  const response = await api.post(VACACION_URL, data);
  return response.data;
};

export const updateVacacion = async (id: number, data: any) => {
  const response = await api.patch(`${VACACION_URL}/${id}`, data);
  return response.data;
};

export const deleteVacacion = async (id: number) => {
  const response = await api.delete(`${VACACION_URL}/${id}`);
  return response.data;
};
