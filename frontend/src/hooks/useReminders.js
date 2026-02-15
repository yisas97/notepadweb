import { useEffect } from 'react'
import { useNotesStore } from '../store/notesStore'
import { isReminderDue } from '../utils/dateHelpers'

export const useReminders = () => {
  const notes = useNotesStore((state) => state.notes)
  const markReminderNotified = useNotesStore((state) => state.markReminderNotified)

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }

    // Check reminders every minute
    const intervalId = setInterval(() => {
      notes.forEach(note => {
        if (note.reminder && !note.reminder.notified) {
          if (isReminderDue(note.reminder.date)) {
            // Show notification
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('Recordatorio de Nota', {
                body: note.title,
                icon: '/vite.svg',
                tag: note.id,
              })
            }
            
            // Mark as notified
            markReminderNotified(note.id)
          }
        }
      })
    }, 60000) // Check every minute

    return () => clearInterval(intervalId)
  }, [notes, markReminderNotified])
}
