import { create } from 'zustand'
import { searchNotes, filterByTags, sortNotes, getAllTags } from '../utils/searchHelpers'
import { notesApi } from '../services/notesApi'

export const useNotesStore = create((set, get) => ({
  // State
  notes: [],
  selectedNoteId: null,
  searchQuery: '',
  selectedTags: [],
  sortBy: 'updatedAt',
  sortOrder: 'desc',
  viewMode: 'grid', // 'grid' or 'list'
  isLoading: false,
  error: null,

  // Actions - CRUD
  fetchNotes: async () => {
    set({ isLoading: true, error: null })
    try {
      const notes = await notesApi.getNotes()
      set({ notes, isLoading: false })
    } catch (error) {
      set({ error: error.message, isLoading: false })
      console.error('Error fetching notes:', error)
    }
  },

  addNote: async (title, content, tags, reminder) => {
    set({ error: null })
    try {
      const noteData = {
        title: title || 'Nueva nota',
        content: content || '',
        tags: tags || [],
        reminder: reminder || null,
      }
      const newNote = await notesApi.createNote(noteData)
      set((state) => ({
        notes: [newNote, ...state.notes],
        selectedNoteId: newNote.id,
      }))
      return newNote.id
    } catch (error) {
      set({ error: error.message })
      console.error('Error adding note:', error)
      throw error
    }
  },

  updateNote: async (id, updates) => {
    set({ error: null })
    try {
      const updatedNote = await notesApi.updateNote(id, updates)
      set((state) => ({
        notes: state.notes.map((note) => (note.id === id ? updatedNote : note)),
      }))
    } catch (error) {
      set({ error: error.message })
      console.error('Error updating note:', error)
      throw error
    }
  },

  deleteNote: async (id) => {
    set({ error: null })
    try {
      await notesApi.deleteNote(id)
      set((state) => ({
        notes: state.notes.filter((note) => note.id !== id),
        selectedNoteId: state.selectedNoteId === id ? null : state.selectedNoteId,
      }))
    } catch (error) {
      set({ error: error.message })
      console.error('Error deleting note:', error)
      throw error
    }
  },

  togglePinNote: async (id) => {
    const note = get().notes.find((n) => n.id === id)
    if (!note) return

    try {
      await get().updateNote(id, { pinned: !note.pinned })
    } catch (error) {
      console.error('Error toggling pin:', error)
    }
  },

  // Actions - Selection
  selectNote: (id) => set({ selectedNoteId: id }),
  clearSelection: () => set({ selectedNoteId: null }),

  // Actions - Search & Filter
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedTags: (tags) => set({ selectedTags: tags }),
  toggleTag: (tag) => {
    set((state) => ({
      selectedTags: state.selectedTags.includes(tag)
        ? state.selectedTags.filter((t) => t !== tag)
        : [...state.selectedTags, tag],
    }))
  },
  clearFilters: () => set({ searchQuery: '', selectedTags: [] }),

  // Actions - Sorting & View
  setSortBy: (sortBy) => set({ sortBy }),
  setSortOrder: (order) => set({ sortOrder: order }),
  setViewMode: (mode) => set({ viewMode: mode }),

  // Actions - Reminders
  setReminder: async (id, reminderDate) => {
    try {
      await get().updateNote(id, {
        reminder: { date: reminderDate, notified: false },
      })
    } catch (error) {
      console.error('Error setting reminder:', error)
    }
  },

  removeReminder: async (id) => {
    try {
      await get().updateNote(id, { reminder: null })
    } catch (error) {
      console.error('Error removing reminder:', error)
    }
  },

  markReminderNotified: async (id) => {
    const note = get().notes.find((n) => n.id === id)
    if (!note || !note.reminder) return

    try {
      await get().updateNote(id, {
        reminder: { ...note.reminder, notified: true },
      })
    } catch (error) {
      console.error('Error marking reminder as notified:', error)
    }
  },

  // Computed values
  getFilteredNotes: () => {
    const state = get()
    let filtered = state.notes

    // Filter by search query
    if (state.searchQuery) {
      filtered = searchNotes(filtered, state.searchQuery)
    }

    // Filter by tags
    if (state.selectedTags.length > 0) {
      filtered = filterByTags(filtered, state.selectedTags)
    }

    // Sort notes (pinned notes always first)
    const sorted = sortNotes(filtered, state.sortBy, state.sortOrder)
    return sorted.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))
  },

  getAllTags: () => {
    return getAllTags(get().notes)
  },

  getSelectedNote: () => {
    const state = get()
    return state.notes.find((note) => note.id === state.selectedNoteId) || null
  },

  getUpcomingReminders: () => {
    const now = Date.now()
    return get()
      .notes.filter(
        (note) =>
          note.reminder && !note.reminder.notified && note.reminder.date > now
      )
      .sort((a, b) => a.reminder.date - b.reminder.date)
  },
}))
