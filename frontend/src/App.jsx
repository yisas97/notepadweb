import { useState, useEffect } from 'react'
import { useNotesStore } from './store/notesStore'
import { useAuthStore } from './store/authStore'
import { useReminders } from './hooks/useReminders'
import { useDebounce } from './hooks/useDebounce'
import { Button } from './components/ui/button'
import { Separator } from './components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './components/ui/dialog'
import { NoteList } from './components/notes/NoteList'
import { NoteEditor } from './components/notes/NoteEditor'
import { NotePreview } from './components/notes/NotePreview'
import { SearchBar } from './components/search/SearchBar'
import { FilterPanel } from './components/search/FilterPanel'
import { Plus, FileText, LogOut, Loader2 } from 'lucide-react'

function App() {
  const [mode, setMode] = useState('list') // 'list', 'edit', 'view'
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [noteToDelete, setNoteToDelete] = useState(null)
  const [searchInput, setSearchInput] = useState('')

  // Auth store
  const { user, logout } = useAuthStore()

  // Notes store
  const notes = useNotesStore((state) => state.notes)
  const selectedNoteId = useNotesStore((state) => state.selectedNoteId)
  const searchQuery = useNotesStore((state) => state.searchQuery)
  const selectedTags = useNotesStore((state) => state.selectedTags)
  const sortBy = useNotesStore((state) => state.sortBy)
  const viewMode = useNotesStore((state) => state.viewMode)
  const isLoading = useNotesStore((state) => state.isLoading)

  const fetchNotes = useNotesStore((state) => state.fetchNotes)
  const addNote = useNotesStore((state) => state.addNote)
  const updateNote = useNotesStore((state) => state.updateNote)
  const deleteNote = useNotesStore((state) => state.deleteNote)
  const togglePinNote = useNotesStore((state) => state.togglePinNote)
  const selectNote = useNotesStore((state) => state.selectNote)
  const clearSelection = useNotesStore((state) => state.clearSelection)
  const setSearchQuery = useNotesStore((state) => state.setSearchQuery)
  const toggleTag = useNotesStore((state) => state.toggleTag)
  const clearFilters = useNotesStore((state) => state.clearFilters)
  const setSortBy = useNotesStore((state) => state.setSortBy)
  const setViewMode = useNotesStore((state) => state.setViewMode)
  const setReminder = useNotesStore((state) => state.setReminder)
  const removeReminder = useNotesStore((state) => state.removeReminder)

  const getFilteredNotes = useNotesStore((state) => state.getFilteredNotes)
  const getAllTags = useNotesStore((state) => state.getAllTags)
  const getSelectedNote = useNotesStore((state) => state.getSelectedNote)

  // Initialize hooks
  useReminders()

  // Fetch notes on mount
  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])
  
  // Debounce search
  const debouncedSearch = useDebounce(searchInput, 300)
  
  useEffect(() => {
    setSearchQuery(debouncedSearch)
  }, [debouncedSearch, setSearchQuery])
  
  // Get computed values
  const filteredNotes = getFilteredNotes()
  const allTags = getAllTags()
  const selectedNote = getSelectedNote()
  
  // Handlers
  const handleNewNote = () => {
    clearSelection()
    setMode('edit')
  }
  
  const handleEditNote = (id) => {
    selectNote(id)
    setMode('edit')
  }
  
  const handleViewNote = (id) => {
    selectNote(id)
    setMode('view')
  }
  
  const handleSaveNote = async (noteData) => {
    try {
      if (noteData.id) {
        // Update existing note
        await updateNote(noteData.id, {
          title: noteData.title,
          content: noteData.content,
          tags: noteData.tags,
        })

        // Handle reminder
        if (noteData.reminder) {
          await setReminder(noteData.id, noteData.reminder.date)
        } else {
          await removeReminder(noteData.id)
        }
      } else {
        // Create new note
        await addNote(
          noteData.title,
          noteData.content,
          noteData.tags,
          noteData.reminder
        )
      }

      setMode('list')
      clearSelection()
    } catch (error) {
      console.error('Error saving note:', error)
    }
  }
  
  const handleDeleteNote = (id) => {
    setNoteToDelete(id)
    setDeleteDialogOpen(true)
  }
  
  const confirmDelete = async () => {
    if (noteToDelete) {
      try {
        await deleteNote(noteToDelete)
        setDeleteDialogOpen(false)
        setNoteToDelete(null)
        setMode('list')
      } catch (error) {
        console.error('Error deleting note:', error)
      }
    }
  }
  
  const handleCancel = () => {
    setMode('list')
    clearSelection()
  }
  
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 h-screen flex flex-col">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold">Notes App</h1>
                <p className="text-sm text-muted-foreground">
                  {notes.length} {notes.length === 1 ? 'nota' : 'notas'}
                  {user && user.name && ` • ${user.name}`}
                  {user && user.email && !user.name && ` • ${user.email}`}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleNewNote}>
                <Plus className="h-4 w-4 mr-2" />
                Nueva Nota
              </Button>
              <Button variant="outline" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
          
          {mode === 'list' && (
            <>
              <SearchBar
                value={searchInput}
                onChange={setSearchInput}
                placeholder="Buscar por título, contenido o etiquetas..."
              />
              <FilterPanel
                allTags={allTags}
                selectedTags={selectedTags}
                onToggleTag={toggleTag}
                onClearFilters={clearFilters}
                sortBy={sortBy}
                onSortByChange={setSortBy}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
            </>
          )}
        </div>
        
        <Separator className="mb-4" />
        
        {/* Main Content */}
        <div className="flex-1 min-h-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">Cargando notas...</p>
              </div>
            </div>
          ) : mode === 'list' ? (
            <NoteList
              notes={filteredNotes}
              viewMode={viewMode}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
              onPin={togglePinNote}
              onSelect={handleViewNote}
            />
          ) : null}
          
          {mode === 'edit' && (
            <NoteEditor
              note={selectedNote}
              onSave={handleSaveNote}
              onCancel={handleCancel}
            />
          )}
          
          {mode === 'view' && selectedNote && (
            <NotePreview
              note={selectedNote}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
            />
          )}
        </div>
      </div>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar nota?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. La nota será eliminada permanentemente.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
            >
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
