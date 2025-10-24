// lib/services/liquidacionService.ts
import api from '../api';

const LIQUIDACION_URL = '/nom-liquidacion';

export const getLiquidaciones = async () => {
  const response = await api.get(LIQUIDACION_URL);
  return response.data;
};

export const createLiquidacion = async (data: any) => {
  const response = await api.post(LIQUIDACION_URL, data);
  return response.data;
};

export const updateLiquidacion = async (id: number, data: any) => {
  const response = await api.patch(`${LIQUIDACION_URL}/${id}`, data);
  return response.data;
};

export const deleteLiquidacion = async (id: number) => {
  const response = await api.delete(`${LIQUIDACION_URL}/${id}`);
  return response.data;
};
