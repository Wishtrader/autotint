import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatBookingDate(
  bookingDate: string | null | undefined,
  bookingTime?: string | null,
  options: { month?: 'short' | 'long'; includeYear?: boolean } = {}
): string {
  if (!bookingDate) return 'Без даты (заявка)'

  const parsed = new Date(
    bookingDate.includes('T') ? bookingDate : `${bookingDate}T00:00:00`
  )
  if (Number.isNaN(parsed.getTime())) return 'Без даты (заявка)'

  const formatted = parsed.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: options.month ?? 'short',
    ...(options.includeYear ? { year: 'numeric' } : {}),
  })

  return bookingTime ? `${formatted} ${bookingTime}` : formatted
}
