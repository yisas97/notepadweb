import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Parsear campos JSON de nota
 */
const parseNoteFields = (note) => {
  return {
    ...note,
    tags: note.tags ? JSON.parse(note.tags) : [],
    reminder: note.reminder ? JSON.parse(note.reminder) : null,
    createdAt: note.createdAt.getTime(),
    updatedAt: note.updatedAt.getTime()
  };
};

/**
 * @desc    Obtener todas las notas del usuario
 * @route   GET /api/notes
 * @access  Private
 */
export const getNotes = async (req, res, next) => {
  try {
    const notes = await prisma.note.findMany({
      where: { userId: req.user.id },
      orderBy: [
        { pinned: 'desc' },
        { updatedAt: 'desc' }
      ]
    });

    const parsedNotes = notes.map(parseNoteFields);

    res.status(200).json({
      success: true,
      data: parsedNotes
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener una nota específica
 * @route   GET /api/notes/:id
 * @access  Private
 */
export const getNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    const note = await prisma.note.findFirst({
      where: {
        id,
        userId: req.user.id
      }
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Nota no encontrada'
      });
    }

    res.status(200).json({
      success: true,
      data: parseNoteFields(note)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Crear nueva nota
 * @route   POST /api/notes
 * @access  Private
 */
export const createNote = async (req, res, next) => {
  try {
    const { title = '', content = '', tags = [], reminder = null, pinned = false, color = null } = req.body;

    const note = await prisma.note.create({
      data: {
        title,
        content,
        tags: JSON.stringify(tags),
        reminder: reminder ? JSON.stringify(reminder) : null,
        pinned,
        color,
        userId: req.user.id
      }
    });

    res.status(201).json({
      success: true,
      data: parseNoteFields(note)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar nota
 * @route   PUT /api/notes/:id
 * @access  Private
 */
export const updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, tags, reminder, pinned, color } = req.body;

    // Verificar que la nota existe y pertenece al usuario
    const existingNote = await prisma.note.findFirst({
      where: {
        id,
        userId: req.user.id
      }
    });

    if (!existingNote) {
      return res.status(404).json({
        success: false,
        message: 'Nota no encontrada'
      });
    }

    // Preparar datos para actualización
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (content !== undefined) updateData.content = content;
    if (tags !== undefined) updateData.tags = JSON.stringify(tags);
    if (reminder !== undefined) updateData.reminder = reminder ? JSON.stringify(reminder) : null;
    if (pinned !== undefined) updateData.pinned = pinned;
    if (color !== undefined) updateData.color = color;

    // Actualizar nota
    const note = await prisma.note.update({
      where: { id },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: parseNoteFields(note)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Eliminar nota
 * @route   DELETE /api/notes/:id
 * @access  Private
 */
export const deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verificar que la nota existe y pertenece al usuario
    const note = await prisma.note.findFirst({
      where: {
        id,
        userId: req.user.id
      }
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Nota no encontrada'
      });
    }

    // Eliminar nota
    await prisma.note.delete({
      where: { id }
    });

    res.status(200).json({
      success: true,
      message: 'Nota eliminada exitosamente'
    });
  } catch (error) {
    next(error);
  }
};
