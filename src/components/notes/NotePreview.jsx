import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Bell } from "lucide-react"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatDate, formatReminderDate } from "@/utils/dateHelpers"

export function NotePreview({ note, onEdit, onDelete }) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl mb-2">{note.title}</CardTitle>
            <div className="flex flex-wrap gap-2 mb-2">
              {note.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Creada: {formatDate(note.createdAt)}</p>
              <p>Modificada: {formatDate(note.updatedAt)}</p>
              {note.reminder && !note.reminder.notified && (
                <div className="flex items-center gap-1 mt-1 text-primary">
                  <Bell className="h-4 w-4" />
                  <span>Recordatorio: {formatReminderDate(note.reminder.date)}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onEdit(note.id)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button variant="destructive" onClick={() => onDelete(note.id)}>
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-auto">
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {note.content || '*Sin contenido*'}
          </ReactMarkdown>
        </div>
      </CardContent>
    </Card>
  )
}
