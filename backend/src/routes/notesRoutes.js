import express from 'express';
import {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote
} from '../controllers/notesController.js';
import { noteValidator, noteIdValidator } from '../validators/noteValidator.js';
import { validate } from '../validators/authValidator.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Todas las rutas de notas requieren autenticación
router.use(protect);

// Rutas
router.route('/')
  .get(getNotes)
  .post(noteValidator, validate, createNote);

router.route('/:id')
  .get(noteIdValidator, validate, getNote)
  .put(noteIdValidator, noteValidator, validate, updateNote)
  .delete(noteIdValidator, validate, deleteNote);

export default router;
