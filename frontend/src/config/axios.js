import axios from 'axios';

// Crear instancia de axios con configuración base
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - Agregar token automáticamente
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Manejo de errores
axiosInstance.interceptors.response.use(
  (response) => {
    // Retornar solo la data de la respuesta
    return response.data;
  },
  (error) => {
    // Manejo de errores específicos
    if (error.response) {
      // Error del servidor
      const { status, data } = error.response;

      // Si es 401 (no autorizado), redirigir a login
      if (status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // Solo redirigir si no estamos ya en login o register
        if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
          window.location.href = '/login';
        }
      }

      // Lanzar error con el mensaje del servidor
      throw new Error(data.message || 'Error en la solicitud');
    } else if (error.request) {
      // Error de red
      throw new Error('No se pudo conectar con el servidor. Verifica tu conexión.');
    } else {
      // Otro tipo de error
      throw new Error(error.message || 'Error desconocido');
    }
  }
);

export default axiosInstance;
