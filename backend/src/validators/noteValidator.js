import { body, param } from 'express-validator';

/**
 * Validador para crear/actualizar nota
 */
export const noteValidator = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('El título no puede exceder 200 caracteres'),
  body('content')
    .optional()
    .trim(),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags debe ser un array'),
  body('reminder')
    .optional()
    .custom((value) => {
      if (value && typeof value !== 'object') {
        throw new Error('Reminder debe ser un objeto');
      }
      return true;
    }),
  body('pinned')
    .optional()
    .isBoolean()
    .withMessage('Pinned debe ser booleano'),
  body('color')
    .optional()
    .trim()
];

/**
 * Validador para ID de nota
 */
export const noteIdValidator = [
  param('id')
    .notEmpty()
    .withMessage('ID de nota requerido')
    .isString()
    .withMessage('ID debe ser string')
];
