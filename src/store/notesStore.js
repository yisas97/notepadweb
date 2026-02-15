import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import { searchNotes, filterByTags, sortNotes, getAllTags } from '../utils/searchHelpers'

const createNote = (title, content, tags = [], reminder = null) => ({
  id: uuidv4(),
  title: title || 'Nueva nota',
  content: content || '',
  tags: tags || [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
  reminder: reminder,
  pinned: false,
  color: null,
})

export const useNotesStore = create((set, get) => ({
  // State
  notes: [],
  selectedNoteId: null,
  searchQuery: '',
  selectedTags: [],
  sortBy: 'updatedAt',
  sortOrder: 'desc',
  viewMode: 'grid', // 'grid' or 'list'

  // Actions - CRUD
  addNote: (title, content, tags, reminder) => {
    const newNote = createNote(title, content, tags, reminder)
    set((state) => ({
      notes: [newNote, ...state.notes],
      selectedNoteId: newNote.id,
    }))
    return newNote.id
  },

  updateNote: (id, updates) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id
          ? { ...note, ...updates, updatedAt: Date.now() }
          : note
      ),
    }))
  },

  deleteNote: (id) => {
    set((state) => ({
      notes: state.notes.filter((note) => note.id !== id),
      selectedNoteId: state.selectedNoteId === id ? null : state.selectedNoteId,
    }))
  },

  togglePinNote: (id) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      ),
    }))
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
  setReminder: (id, reminderDate) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id
          ? {
              ...note,
              reminder: { date: reminderDate, notified: false },
              updatedAt: Date.now(),
            }
          : note
      ),
    }))
  },

  removeReminder: (id) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id
          ? { ...note, reminder: null, updatedAt: Date.now() }
          : note
      ),
    }))
  },

  markReminderNotified: (id) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id && note.reminder
          ? {
              ...note,
              reminder: { ...note.reminder, notified: true },
            }
          : note
      ),
    }))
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
