import axios from '../config/axios';

/**
 * Servicio de API para notas
 */
export const notesApi = {
  /**
   * Obtener todas las notas del usuario autenticado
   */
  getNotes: async () => {
    const response = await axios.get('/notes');
    return response.data;
  },

  /**
   * Obtener una nota específica
   */
  getNote: async (id) => {
    const response = await axios.get(`/notes/${id}`);
    return response.data;
  },

  /**
   * Crear nueva nota
   */
  createNote: async (noteData) => {
    const response = await axios.post('/notes', noteData);
    return response.data;
  },

  /**
   * Actualizar nota existente
   */
  updateNote: async (id, noteData) => {
    const response = await axios.put(`/notes/${id}`, noteData);
    return response.data;
  },

  /**
   * Eliminar nota
   */
  deleteNote: async (id) => {
    await axios.delete(`/notes/${id}`);
  }
};
