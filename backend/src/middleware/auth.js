import { PrismaClient } from '@prisma/client';
import { verifyToken } from '../utils/generateToken.js';

const prisma = new PrismaClient();

/**
 * Middleware de autenticación JWT
 * Verifica el token en el header Authorization y agrega req.user
 */
export const protect = async (req, res, next) => {
  let token;

  // Verificar si hay token en el header Authorization
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Obtener token del header
      token = req.headers.authorization.split(' ')[1];

      // Verificar token
      const decoded = verifyToken(token);

      // Obtener usuario de la base de datos (sin password)
      req.user = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: {
          id: true,
          email: true,
          name: true,
          createdAt: true,
          updatedAt: true
        }
      });

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Usuario no encontrado'
        });
      }

      next();
    } catch (error) {
      console.error('Error en autenticación:', error);
      return res.status(401).json({
        success: false,
        message: 'No autorizado, token inválido'
      });
    }
  } else {
    return res.status(401).json({
      success: false,
      message: 'No autorizado, token no proporcionado'
    });
  }
};
