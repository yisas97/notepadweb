import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Save, X, Plus, Bell, BellOff } from "lucide-react"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ReminderForm } from '../reminders/ReminderForm'

export function NoteEditor({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note?.title || '')
  const [content, setContent] = useState(note?.content || '')
  const [tags, setTags] = useState(note?.tags || [])
  const [tagInput, setTagInput] = useState('')
  const [reminder, setReminder] = useState(note?.reminder || null)

  const handleSave = () => {
    if (!title.trim()) {
      alert('El título no puede estar vacío')
      return
    }

    onSave({
      id: note?.id,
      title: title.trim(),
      content: content.trim(),
      tags,
      reminder,
    })
  }

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim()
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag])
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag()
    }
  }

  return (
    <div className="h-full flex flex-col">
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>{note?.id ? 'Editar Nota' : 'Nueva Nota'}</CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col gap-4">
          {/* Title Input */}
          <div>
            <label className="text-sm font-medium mb-2 block">Título</label>
            <Input
              placeholder="Título de la nota..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg font-semibold"
            />
          </div>

          {/* Tags Input */}
          <div>
            <label className="text-sm font-medium mb-2 block">Etiquetas</label>
            <div className="flex gap-2 mb-2">
              <Input
                placeholder="Agregar etiqueta..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button type="button" onClick={handleAddTag} size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {/* Reminder */}
          <div>
            <label className="text-sm font-medium mb-2 block">Recordatorio</label>
            <ReminderForm
              reminder={reminder}
              onReminderChange={setReminder}
            />
          </div>

          <Separator />

          {/* Content Editor with Preview */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
            {/* Editor */}
            <div className="flex flex-col">
              <label className="text-sm font-medium mb-2">Contenido (Markdown)</label>
              <Textarea
                placeholder="Escribe tu nota en formato Markdown..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="flex-1 font-mono text-sm resize-none"
              />
            </div>

            {/* Preview */}
            <div className="flex flex-col border rounded-md p-4 bg-muted/50 overflow-auto">
              <label className="text-sm font-medium mb-2">Vista Previa</label>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {content || '*Sin contenido*'}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancelar
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Guardar
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
