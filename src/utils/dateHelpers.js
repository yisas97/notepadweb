import { format, formatDistanceToNow, isPast, isFuture } from 'date-fns'
import { es } from 'date-fns/locale'

export const formatDate = (timestamp) => {
  return format(new Date(timestamp), "dd MMM yyyy, HH:mm", { locale: es })
}

export const formatRelativeDate = (timestamp) => {
  return formatDistanceToNow(new Date(timestamp), { 
    addSuffix: true,
    locale: es 
  })
}

export const isReminderDue = (reminderTimestamp) => {
  return isPast(new Date(reminderTimestamp))
}

export const isReminderUpcoming = (reminderTimestamp) => {
  return isFuture(new Date(reminderTimestamp))
}

export const formatReminderDate = (timestamp) => {
  const date = new Date(timestamp)
  return format(date, "dd/MM/yyyy HH:mm", { locale: es })
}
