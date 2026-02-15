import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

// Importar rutas
import authRoutes from './routes/authRoutes.js';
import notesRoutes from './routes/notesRoutes.js';

// Importar middlewares
import { errorHandler, notFound } from './middleware/errorHandler.js';

// Cargar variables de entorno
dotenv.config();

// Crear aplicación Express
const app = express();

// ===== MIDDLEWARES GLOBALES =====

// Helmet - Security headers
app.use(helmet());

// CORS - Configuración
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting para rutas de autenticación (prevenir brute force)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // 5 intentos por ventana
  message: {
    success: false,
    message: 'Demasiados intentos de autenticación, intenta de nuevo en 15 minutos'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting general para API
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // 100 requests por ventana
  message: {
    success: false,
    message: 'Demasiadas peticiones, intenta de nuevo más tarde'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// ===== RUTAS =====

// Ruta de health check
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Rutas de API con rate limiting
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/notes', apiLimiter, notesRoutes);

// ===== ERROR HANDLERS =====

// Manejo de rutas no encontradas
app.use(notFound);

// Manejo global de errores
app.use(errorHandler);

// ===== INICIAR SERVIDOR =====

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🚀 Servidor iniciado exitosamente   ║
╠════════════════════════════════════════╣
║  Puerto: ${PORT.toString().padEnd(29)} ║
║  Entorno: ${(process.env.NODE_ENV || 'development').padEnd(27)} ║
║  Health: http://localhost:${PORT}/health${' '.repeat(4)} ║
╚════════════════════════════════════════╝
  `);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (err) => {
  console.error('❌ Error no manejado:', err);
  process.exit(1);
});
