import express from 'express';
import { register, login, getMe, logout } from '../controllers/authController.js';
import { registerValidator, loginValidator, validate } from '../validators/authValidator.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Rutas públicas
router.post('/register', registerValidator, validate, register);
router.post('/login', loginValidator, validate, login);

// Rutas protegidas
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

export default router;
