'use client'

import { useEffect, useState } from 'react'
import { CalendarDays, Clock, CheckCircle2, XCircle, Users } from 'lucide-react'
import Link from 'next/link'

interface Stats {
  total: number
  pending: number
  confirmed: number
  completed: number
  cancelled: number
  today: number
}

interface RecentBooking {
  id: string
  name: string
  car: string
  service: string
  booking_date: string
  booking_time: string
  status: string
  created_at: string
}

interface RecentSubscriber {
  id: number
  telegram_id: number
  first_name: string | null
  last_name: string | null
  username: string | null
  started_at: string
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [recent, setRecent] = useState<RecentBooking[]>([])
  const [subscribersCount, setSubscribersCount] = useState(0)
  const [recentSubscribers, setRecentSubscribers] = useState<RecentSubscriber[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const now = new Date()
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`

      const [resToday, resAll, resUsers] = await Promise.all([
        fetch(`/api/bookings?date=${today}`),
        fetch('/api/bookings'),
        fetch('/api/telegram/users').catch(() => null),
      ])

      const { bookings: todayBookings } = await resToday.json()
      const { bookings: allBookings } = await resAll.json()

      if (resUsers?.ok) {
        const { users } = await resUsers.json()
        const list: RecentSubscriber[] = users || []
        setSubscribersCount(list.length)
        setRecentSubscribers(list.slice(0, 5))
      }

      const all = allBookings || []
      setStats({
        total: all.length,
        pending: all.filter((b: { status: string }) => b.status === 'pending').length,
        confirmed: all.filter((b: { status: string }) => b.status === 'confirmed').length,
        completed: all.filter((b: { status: string }) => b.status === 'completed').length,
        cancelled: all.filter((b: { status: string }) => b.status === 'cancelled').length,
        today: todayBookings?.length || 0,
      })

      setRecent(all.slice(0, 5))
      setLoading(false)
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const statCards = [
    { label: 'Всего', value: stats?.total || 0, icon: CalendarDays, color: 'text-primary' },
    { label: 'Ожидают', value: stats?.pending || 0, icon: Clock, color: 'text-yellow-500' },
    { label: 'Подтверждены', value: stats?.confirmed || 0, icon: CheckCircle2, color: 'text-green-500' },
    { label: 'Выполнены', value: stats?.completed || 0, icon: CheckCircle2, color: 'text-blue-500' },
    { label: 'Отменены', value: stats?.cancelled || 0, icon: XCircle, color: 'text-red-500' },
    { label: 'Сегодня', value: stats?.today || 0, icon: CalendarDays, color: 'text-primary' },
  ]

  const statusLabels: Record<string, string> = {
    pending: 'Ожидает',
    confirmed: 'Подтверждена',
    completed: 'Выполнена',
    cancelled: 'Отменена',
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-500/10 text-yellow-500',
    confirmed: 'bg-green-500/10 text-green-500',
    completed: 'bg-blue-500/10 text-blue-500',
    cancelled: 'bg-red-500/10 text-red-500',
  }

  return (
    <div>
      <h1 className="font-display text-xl sm:text-2xl font-bold mb-5 sm:mb-8">Дашборд</h1>

      <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4 mb-5 sm:mb-8">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-border bg-card p-3 sm:p-4"
          >
            <card.icon className={`size-4 sm:size-5 ${card.color} mb-1.5 sm:mb-2`} />
            <p className="text-lg sm:text-2xl font-bold">{card.value}</p>
            <p className="text-[10px] sm:text-xs text-muted-foreground">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-3 sm:p-4">
          <h2 className="font-semibold text-sm sm:text-base">Последние записи</h2>
          <Link
            href="/admin/bookings"
            className="text-xs sm:text-sm text-primary hover:underline"
          >
            Все →
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recent.length === 0 ? (
            <p className="p-6 text-center text-muted-foreground text-sm">Нет записей</p>
          ) : (
            recent.map((booking) => (
              <Link
                key={booking.id}
                href={`/admin/bookings/${booking.id}`}
                className="flex items-center justify-between p-3 sm:p-4 hover:bg-white/5 transition-colors gap-3"
              >
                <div className="min-w-0">
                  <p className="font-medium text-sm sm:text-base truncate">{booking.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">
                    {booking.car} · {booking.service}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs sm:text-sm">
                    {new Date(booking.booking_date).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'short',
                    })}{' '}
                    {booking.booking_time}
                  </p>
                  <span className={`inline-block mt-1 rounded-full px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium ${statusColors[booking.status]}`}>
                    {statusLabels[booking.status]}
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>

      <div className="mt-5 sm:mt-8 rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-primary" />
            <h2 className="font-semibold text-sm sm:text-base">Подписчики бота</h2>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
              {subscribersCount}
            </span>
          </div>
          <Link
            href="/admin/subscribers"
            className="text-xs sm:text-sm text-primary hover:underline"
          >
            Все →
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentSubscribers.length === 0 ? (
            <p className="p-6 text-center text-muted-foreground text-sm">Нет подписчиков</p>
          ) : (
            recentSubscribers.map((sub) => {
              const name = [sub.first_name, sub.last_name].filter(Boolean).join(' ') || 'Без имени'
              return (
                <div
                  key={sub.id}
                  className="flex items-center justify-between p-3 sm:p-4 gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-sm sm:text-base truncate">{name}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground truncate">
                      {sub.username ? `@${sub.username}` : `ID ${sub.telegram_id}`}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {new Date(sub.started_at).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
