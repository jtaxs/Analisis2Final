import api from '../api'; // Asume que tienes un archivo api.ts que exporta una instancia de Axios configurada

const NOMINA_URL = '/nom-nomina';

// Interfaz para tipar los objetos de nómina y asegurar consistencia
interface Nomina {
  nomNominaId?: number;
  pnoPeriodoId: number;
  nomFechaCalculo: string;
  nomDescripcion: string;
  nomEstado: string;
}

// --- FUNCIONES CRUD EXISTENTES (CON TIPADO MEJORADO) ---

/**
 * Obtiene la lista completa de todas las nóminas.
 * @returns Una promesa que se resuelve con un array de objetos Nomina.
 */
export const getNominas = async (): Promise<Nomina[]> => {
  const response = await api.get(NOMINA_URL);
  return response.data;
};

/**
 * Crea un nuevo registro de nómina en la base de datos.
 * @param data - El objeto de la nómina a crear (sin el ID).
 * @returns Una promesa que se resuelve con el objeto de la nómina recién creada.
 */
export const createNomina = async (data: Omit<Nomina, 'nomNominaId'>): Promise<Nomina> => {
  const response = await api.post(NOMINA_URL, data);
  return response.data;
};

/**
 * Actualiza una nómina existente por su ID.
 * @param id - El ID de la nómina a actualizar.
 * @param data - Un objeto con los campos de la nómina que se van a modificar.
 * @returns Una promesa que se resuelve con el objeto de la nómina actualizada.
 */
export const updateNomina = async (id: number, data: Partial<Nomina>): Promise<Nomina> => {
  // Usamos PATCH para actualizaciones parciales, si tu API usa PUT, puedes cambiarlo.
  const response = await api.patch(`${NOMINA_URL}/${id}`, data);
  return response.data;
};

/**
 * Elimina una nómina por su ID.
 * @param id - El ID de la nómina a eliminar.
 */
export const deleteNomina = async (id: number): Promise<void> => {
  const response = await api.delete(`${NOMINA_URL}/${id}`);
  return response.data;
};


// --- NUEVAS FUNCIONES PARA GENERACIÓN DE ARCHIVOS ---
// Estas son las funciones que faltaban y que el componente de la página necesita.

/**
 * Solicita al servidor la generación de un archivo PDF para una nómina específica.
 * @param id - El ID de la nómina.
 * @returns Una promesa que se resuelve con el archivo PDF como un objeto Blob.
 */
export const generateNominaPdf = async (id: number): Promise<Blob> => {
  const response = await api.get(`${NOMINA_URL}/${id}/pdf`, {
    responseType: 'blob', // ¡Importante! Le indica a Axios que espere un archivo como respuesta.
  });
  return response.data;
};

/**
 * Solicita al servidor la generación de un archivo XML para una nómina específica.
 * @param id - El ID de la nómina.
 * @returns Una promesa que se resuelve con el archivo XML como un objeto Blob.
 */
export const generateNominaXml = async (id: number): Promise<Blob> => {
  const response = await api.get(`${NOMINA_URL}/${id}/xml`, {
    responseType: 'blob', // ¡Importante! Le indica a Axios que espere un archivo como respuesta.
  });
  return response.data;
};

