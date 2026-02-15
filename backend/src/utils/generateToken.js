import jwt from 'jsonwebtoken';

/**
 * Generar JWT token
 * @param {string} userId - ID del usuario
 * @returns {string} - Token JWT firmado
 */
export const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

/**
 * Verificar JWT token
 * @param {string} token - Token JWT
 * @returns {object} - Payload decodificado
 */
export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
