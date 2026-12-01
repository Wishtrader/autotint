'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { Search, ChevronDown, X, SlidersHorizontal, Trash2, Loader2, AlertTriangle } from 'lucide-react'
import { cn, formatBookingDate } from '@/lib/utils'

interface Booking {
  id: string
  name: string
  phone: string
  car: string
  service: string
  booking_date: string | null
  booking_time: string | null
  status: string
  created_at: string
}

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

const dateFilters = [
  { value: 'all', label: 'Все даты' },
  { value: 'today', label: 'Сегодня' },
  { value: 'tomorrow', label: 'Завтра' },
  { value: 'week', label: 'Эта неделя' },
  { value: 'month', label: 'Этот месяц' },
  { value: 'past', label: 'Прошедшие' },
  { value: 'no_date', label: 'Без даты (заявки)' },
]

function DropdownFilter({
  label,
  options,
  value,
  onChange,
  icon,
}: {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (v: string) => void
  icon?: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const active = value !== 'all'
  const currentLabel = options.find((o) => o.value === value)?.label || label

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center gap-1 text-xs font-medium uppercase transition-colors',
          active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
        )}
      >
        {icon}
        {label}
        <ChevronDown className={cn('size-3 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-20 min-w-[160px] rounded-xl border border-border bg-card shadow-xl p-1">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
              className={cn(
                'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                value === opt.value
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function DateFilter({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const active = value !== 'all'
  const currentLabel = dateFilters.find((d) => d.value === value)?.label || 'Дата'

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center gap-1 text-xs font-medium uppercase transition-colors',
          active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
        )}
      >
        Дата
        <ChevronDown className={cn('size-3 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-20 min-w-[160px] rounded-xl border border-border bg-card shadow-xl p-1">
          {dateFilters.map((opt) => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
              className={cn(
                'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                value === opt.value
                  ? 'bg-primary/10 text-primary'
                  : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [serviceFilter, setServiceFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')
  const [sortField, setSortField] = useState<'date' | 'name'>('date')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [cleanupMenuOpen, setCleanupMenuOpen] = useState(false)
  const cleanupMenuRef = useRef<HTMLDivElement>(null)
  const [confirmDelete, setConfirmDelete] = useState<{
    title: string
    description: string
    payload: { id?: string; ids?: string[]; scope?: 'cancelled' | 'completed' | 'all' }
  } | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  useEffect(() => {
    fetchBookings()
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (cleanupMenuRef.current && !cleanupMenuRef.current.contains(e.target as Node)) {
        setCleanupMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const fetchBookings = async () => {
    const res = await fetch('/api/bookings')
    const { bookings: data } = await res.json()
    setBookings(data || [])
    setLoading(false)
  }

  const services = [...new Set(bookings.map((b) => b.service))].sort()

  const filterByDateRange = (b: Booking): boolean => {
    if (dateFilter === 'all') return true
    if (dateFilter === 'no_date') return !b.booking_date
    if (!b.booking_date) return false

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const bookingDate = new Date(b.booking_date + 'T00:00:00')

    switch (dateFilter) {
      case 'today':
        return bookingDate.toDateString() === today.toDateString()
      case 'tomorrow': {
        const tomorrow = new Date(today)
        tomorrow.setDate(today.getDate() + 1)
        return bookingDate.toDateString() === tomorrow.toDateString()
      }
      case 'week': {
        const weekEnd = new Date(today)
        weekEnd.setDate(today.getDate() + 7)
        return bookingDate >= today && bookingDate <= weekEnd
      }
      case 'month': {
        const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0)
        return bookingDate >= today && bookingDate <= monthEnd
      }
      case 'past':
        return bookingDate < today
      default:
        return true
    }
  }

  const filtered = bookings.filter((b) => {
    if (search) {
      const q = search.toLowerCase()
      const match = b.name.toLowerCase().includes(q) || b.phone.includes(q) || b.car.toLowerCase().includes(q)
      if (!match) return false
    }
    if (statusFilter !== 'all' && b.status !== statusFilter) return false
    if (serviceFilter !== 'all' && b.service !== serviceFilter) return false
    if (!filterByDateRange(b)) return false
    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    if (sortField === 'date') {
      const da = a.booking_date ? `${a.booking_date}T${a.booking_time || '00:00'}` : a.created_at
      const db = b.booking_date ? `${b.booking_date}T${b.booking_time || '00:00'}` : b.created_at
      return sortDir === 'asc' ? da.localeCompare(db) : db.localeCompare(da)
    }
    return sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  })

  const toggleSort = (field: 'date' | 'name') => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  const hasActiveFilters = search || statusFilter !== 'all' || serviceFilter !== 'all' || dateFilter !== 'all'

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('all')
    setServiceFilter('all')
    setDateFilter('all')
  }

  const updateStatus = async (id: string, newStatus: string) => {
    await fetch('/api/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: newStatus }),
    })
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    )
  }

  const cancelledCount = bookings.filter((b) => b.status === 'cancelled').length
  const completedCount = bookings.filter((b) => b.status === 'completed').length
  const visibleIds = sorted.map((b) => b.id)
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id))

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleSelectAllVisible = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)))
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])))
    }
  }

  const executeDelete = async () => {
    if (!confirmDelete) return
    setDeleting(true)
    setDeleteError(null)

    try {
      const { payload } = confirmDelete
      const url = payload.id ? `/api/bookings?id=${encodeURIComponent(payload.id)}` : '/api/bookings'
      const res = await fetch(url, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: payload.id ? undefined : JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        setDeleteError(data?.error || 'Не удалось удалить записи')
        setDeleting(false)
        return
      }

      if (payload.id) {
        setBookings((prev) => prev.filter((b) => b.id !== payload.id))
        setSelectedIds((prev) => prev.filter((id) => id !== payload.id))
      } else if (payload.ids) {
        const removed = new Set(payload.ids)
        setBookings((prev) => prev.filter((b) => !removed.has(b.id)))
        setSelectedIds((prev) => prev.filter((id) => !removed.has(id)))
      } else if (payload.scope === 'cancelled' || payload.scope === 'completed') {
        const removedIds = new Set(
          bookings.filter((b) => b.status === payload.scope).map((b) => b.id)
        )
        setBookings((prev) => prev.filter((b) => b.status !== payload.scope))
        setSelectedIds((prev) => prev.filter((id) => !removedIds.has(id)))
      } else if (payload.scope === 'all') {
        setBookings([])
        setSelectedIds([])
      }

      setConfirmDelete(null)
    } catch {
      setDeleteError('Ошибка сети при удалении')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-xl sm:text-2xl font-bold">Записи</h1>
          {!loading && (
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {bookings.length}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="size-3" />
              Сбросить фильтры
            </button>
          )}

          {bookings.length > 0 && (
            <div ref={cleanupMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setCleanupMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-red-400 hover:bg-red-500/20 transition-colors"
              >
                <Trash2 className="size-3.5" />
                Очистить базу
                <ChevronDown className={cn('size-3.5 transition-transform', cleanupMenuOpen && 'rotate-180')} />
              </button>

              {cleanupMenuOpen && (
                <div className="absolute right-0 top-full mt-1.5 z-30 w-64 rounded-xl border border-border bg-card shadow-xl p-1.5">
                  <button
                    type="button"
                    disabled={cancelledCount === 0}
                    onClick={() => {
                      setCleanupMenuOpen(false)
                      setDeleteError(null)
                      setConfirmDelete({
                        title: 'Удалить отменённые записи?',
                        description: `Будут безвозвратно удалены все отменённые записи (${cancelledCount} шт.).`,
                        payload: { scope: 'cancelled' },
                      })
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs sm:text-sm text-foreground hover:bg-white/5 disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <span>Удалить отменённые</span>
                    <span className="text-xs text-muted-foreground">{cancelledCount}</span>
                  </button>

                  <button
                    type="button"
                    disabled={completedCount === 0}
                    onClick={() => {
                      setCleanupMenuOpen(false)
                      setDeleteError(null)
                      setConfirmDelete({
                        title: 'Удалить выполненные записи?',
                        description: `Будут безвозвратно удалены все выполненные записи (${completedCount} шт.).`,
                        payload: { scope: 'completed' },
                      })
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs sm:text-sm text-foreground hover:bg-white/5 disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <span>Удалить выполненные</span>
                    <span className="text-xs text-muted-foreground">{completedCount}</span>
                  </button>

                  {hasActiveFilters && sorted.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCleanupMenuOpen(false)
                        setDeleteError(null)
                        setConfirmDelete({
                          title: 'Удалить отфильтрованные записи?',
                          description: `Будут безвозвратно удалены все записи по текущему фильтру (${sorted.length} шт.).`,
                          payload: { ids: sorted.map((b) => b.id) },
                        })
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs sm:text-sm text-foreground hover:bg-white/5"
                    >
                      <span>Удалить по фильтру</span>
                      <span className="text-xs text-muted-foreground">{sorted.length}</span>
                    </button>
                  )}

                  <div className="my-1 border-t border-border" />

                  <button
                    type="button"
                    onClick={() => {
                      setCleanupMenuOpen(false)
                      setDeleteError(null)
                      setConfirmDelete({
                        title: 'Очистить всю базу записей?',
                        description: `Будут безвозвратно удалены ВСЕ записи и заявки (${bookings.length} шт.). Это действие нельзя отменить.`,
                        payload: { scope: 'all' },
                      })
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs sm:text-sm font-medium text-red-400 hover:bg-red-500/10"
                  >
                    <span>Удалить вообще все</span>
                    <span className="text-xs">{bookings.length}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {selectedIds.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-xs sm:text-sm">
          <span className="font-medium text-foreground">
            Выбрано записей: <strong>{selectedIds.length}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Снять выделение
            </button>
            <button
              type="button"
              onClick={() => {
                setDeleteError(null)
                setConfirmDelete({
                  title: 'Удалить выбранные записи?',
                  description: `Будут безвозвратно удалены выбранные записи (${selectedIds.length} шт.).`,
                  payload: { ids: selectedIds },
                })
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-3.5 py-1 text-xs font-semibold text-white hover:bg-red-600 transition-colors"
            >
              <Trash2 className="size-3.5" />
              Удалить выбранные
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-4 sm:mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Поиск по имени, телефону, авто…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : sorted.length === 0 ? (
          <p className="p-8 text-center text-muted-foreground text-sm">
            {hasActiveFilters ? 'Нет записей по выбранным фильтрам' : 'Нет записей'}
          </p>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground uppercase">
                    <th className="w-10 p-4">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAllVisible}
                        aria-label="Выбрать все показанные записи"
                        className="size-4 rounded border-border accent-primary cursor-pointer"
                      />
                    </th>
                    <th className="p-4">
                      <button
                        onClick={() => toggleSort('name')}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        Клиент
                        <ChevronDown className={cn('size-3 transition-transform', sortField === 'name' && sortDir === 'asc' && 'rotate-180')} />
                      </button>
                    </th>
                    <th className="p-4">Авто</th>
                    <th className="p-4">
                      <DropdownFilter
                        label="Услуга"
                        options={[
                          { value: 'all', label: 'Все услуги' },
                          ...services.map((s) => ({ value: s, label: s })),
                        ]}
                        value={serviceFilter}
                        onChange={setServiceFilter}
                      />
                    </th>
                    <th className="p-4">
                      <DateFilter value={dateFilter} onChange={setDateFilter} />
                    </th>
                    <th className="p-4">
                      <DropdownFilter
                        label="Статус"
                        options={[
                          { value: 'all', label: 'Все статусы' },
                          ...Object.entries(statusLabels).map(([v, l]) => ({ value: v, label: l })),
                        ]}
                        value={statusFilter}
                        onChange={setStatusFilter}
                      />
                    </th>
                    <th className="p-4 text-xs font-medium text-muted-foreground uppercase">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {sorted.map((booking) => (
                    <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                      <td className="w-10 p-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(booking.id)}
                          onChange={() => toggleSelect(booking.id)}
                          aria-label={`Выбрать запись ${booking.name}`}
                          className="size-4 rounded border-border accent-primary cursor-pointer"
                        />
                      </td>
                      <td className="p-4">
                        <Link href={`/admin/bookings/${booking.id}`} className="hover:text-primary transition-colors">
                          <p className="font-medium">{booking.name}</p>
                          <p className="text-xs text-muted-foreground">{booking.phone}</p>
                        </Link>
                      </td>
                      <td className="p-4 text-sm">{booking.car}</td>
                      <td className="p-4 text-sm">{booking.service}</td>
                      <td className={cn('p-4 text-sm', !booking.booking_date && 'text-muted-foreground')}>
                        {formatBookingDate(booking.booking_date, booking.booking_time, { includeYear: true })}
                      </td>
                      <td className="p-4">
                        <span className={cn('inline-block rounded-full px-2.5 py-0.5 text-xs font-medium', statusColors[booking.status])}>
                          {statusLabels[booking.status]}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <select
                              value={booking.status}
                              onChange={(e) => updateStatus(booking.id, e.target.value)}
                              className="text-xs bg-transparent border border-border rounded-lg px-2 py-1 pr-6 appearance-none cursor-pointer"
                            >
                              <option value="pending">Ожидает</option>
                              <option value="confirmed">Подтвердить</option>
                              <option value="completed">Выполнена</option>
                              <option value="cancelled">Отменить</option>
                            </select>
                            <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground pointer-events-none" />
                          </div>
                          <button
                            type="button"
                            title="Удалить запись"
                            onClick={() => {
                              setDeleteError(null)
                              setConfirmDelete({
                                title: 'Удалить запись?',
                                description: `Запись клиента «${booking.name}» (${booking.car}) будет удалена безвозвратно.`,
                                payload: { id: booking.id },
                              })
                            }}
                            className="rounded-lg p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile filters row */}
            <div className="lg:hidden flex items-center gap-4 px-4 py-3 border-b border-border overflow-x-auto">
              <SlidersHorizontal className="size-4 text-muted-foreground shrink-0" />
              <DropdownFilter
                label="Услуга"
                options={[
                  { value: 'all', label: 'Все услуги' },
                  ...services.map((s) => ({ value: s, label: s })),
                ]}
                value={serviceFilter}
                onChange={setServiceFilter}
              />
              <DateFilter value={dateFilter} onChange={setDateFilter} />
              <DropdownFilter
                label="Статус"
                options={[
                  { value: 'all', label: 'Все статусы' },
                  ...Object.entries(statusLabels).map(([v, l]) => ({ value: v, label: l })),
                ]}
                value={statusFilter}
                onChange={setStatusFilter}
              />
            </div>

            {/* Mobile cards */}
            <div className="lg:hidden divide-y divide-border">
              {sorted.map((booking) => (
                <Link
                  key={booking.id}
                  href={`/admin/bookings/${booking.id}`}
                  className="block p-4 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(booking.id)}
                        onChange={() => toggleSelect(booking.id)}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Выбрать запись ${booking.name}`}
                        className="mt-1 size-4 shrink-0 rounded border-border accent-primary cursor-pointer"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-sm">{booking.name}</p>
                        <p className="text-xs text-muted-foreground">{booking.phone}</p>
                      </div>
                    </div>
                    <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium', statusColors[booking.status])}>
                      {statusLabels[booking.status]}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 pl-6">{booking.car} · {booking.service}</p>
                  <div className="flex items-center justify-between pl-6">
                    <p className="text-xs text-muted-foreground">
                      {formatBookingDate(booking.booking_date, booking.booking_time)}
                    </p>
                    <div className="flex items-center gap-2">
                      <select
                        value={booking.status}
                        onChange={(e) => {
                          e.preventDefault()
                          updateStatus(booking.id, e.target.value)
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[10px] bg-transparent border border-border rounded-lg px-2 py-1 appearance-none cursor-pointer"
                      >
                        <option value="pending">Ожидает</option>
                        <option value="confirmed">Подтвердить</option>
                        <option value="completed">Выполнена</option>
                        <option value="cancelled">Отменить</option>
                      </select>
                      <button
                        type="button"
                        title="Удалить запись"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          setDeleteError(null)
                          setConfirmDelete({
                            title: 'Удалить запись?',
                            description: `Запись клиента «${booking.name}» (${booking.car}) будет удалена безвозвратно.`,
                            payload: { id: booking.id },
                          })
                        }}
                        className="rounded-lg p-1 text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Confirmation modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => !deleting && setConfirmDelete(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                <AlertTriangle className="size-5" />
              </div>
              <div>
                <h2 className="font-display text-base sm:text-lg font-bold">{confirmDelete.title}</h2>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {confirmDelete.description}
                </p>
              </div>
            </div>

            {deleteError && (
              <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {deleteError}
              </p>
            )}

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmDelete(null)}
                className="rounded-full border border-border px-4 py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
              >
                Отмена
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={executeDelete}
                className="inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {deleting && <Loader2 className="size-4 animate-spin" />}
                {deleting ? 'Удаление…' : 'Удалить'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
