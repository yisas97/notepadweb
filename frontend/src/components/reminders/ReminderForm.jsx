import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Bell, BellOff, Calendar as CalendarIcon } from "lucide-react"
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { cn } from "@/lib/utils"

export function ReminderForm({ reminder, onReminderChange }) {
  const [date, setDate] = useState(reminder ? new Date(reminder.date) : new Date())
  const [time, setTime] = useState(
    reminder ? format(new Date(reminder.date), 'HH:mm') : '12:00'
  )

  const handleSetReminder = () => {
    const [hours, minutes] = time.split(':')
    const reminderDate = new Date(date)
    reminderDate.setHours(parseInt(hours), parseInt(minutes), 0, 0)
    
    onReminderChange({
      date: reminderDate.getTime(),
      notified: false
    })
  }

  const handleRemoveReminder = () => {
    onReminderChange(null)
  }

  if (reminder) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 border rounded-md bg-muted/50">
          <Bell className="h-4 w-4 text-primary" />
          <span className="text-sm">
            {format(new Date(reminder.date), "dd 'de' MMMM, yyyy 'a las' HH:mm", { locale: es })}
          </span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleRemoveReminder}
        >
          <BellOff className="h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className={cn(
              "flex-1 justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP", { locale: es }) : "Seleccionar fecha"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            initialFocus
          />
        </PopoverContent>
      </Popover>
      
      <Input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="w-32"
      />
      
      <Button
        type="button"
        variant="default"
        size="icon"
        onClick={handleSetReminder}
      >
        <Bell className="h-4 w-4" />
      </Button>
    </div>
  )
}
