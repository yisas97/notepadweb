import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2, Edit, Pin, Bell } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatRelativeDate, formatReminderDate } from "@/utils/dateHelpers"

export function NoteCard({ note, onEdit, onDelete, onPin, onSelect }) {
  return (
    <Card 
      className={cn(
        "group hover:shadow-lg transition-all duration-200 cursor-pointer",
        note.pinned && "border-primary border-2"
      )}
      onClick={() => onSelect(note.id)}
    >
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold line-clamp-1">
          {note.title}
        </CardTitle>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation()
              onPin(note.id)
            }}
            className="h-8 w-8"
          >
            <Pin className={cn("h-4 w-4", note.pinned && "fill-current text-primary")} />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation()
              onEdit(note.id)
            }}
            className="h-8 w-8"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation()
              onDelete(note.id)
            }}
            className="h-8 w-8"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-3 whitespace-pre-wrap">
          {note.content || 'Sin contenido'}
        </p>
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {note.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-0 text-xs text-muted-foreground">
        <span>{formatRelativeDate(note.updatedAt)}</span>
        {note.reminder && !note.reminder.notified && (
          <div className="flex items-center gap-1 text-primary">
            <Bell className="h-3 w-3" />
            <span className="text-xs">{formatReminderDate(note.reminder.date)}</span>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
