import { ScrollArea } from "@/components/ui/scroll-area"
import { NoteCard } from "./NoteCard"
import { cn } from "@/lib/utils"

export function NoteList({ 
  notes, 
  viewMode = 'grid',
  onEdit, 
  onDelete, 
  onPin,
  onSelect 
}) {
  if (notes.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <p>No hay notas que mostrar</p>
      </div>
    )
  }

  return (
    <ScrollArea className="h-full">
      <div className={cn(
        viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" 
          : "flex flex-col gap-3",
        "p-4"
      )}>
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
            onPin={onPin}
            onSelect={onSelect}
          />
        ))}
      </div>
    </ScrollArea>
  )
}
