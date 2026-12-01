'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, Users, RefreshCw, ExternalLink, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TelegramSubscriber {
  id: number
  telegram_id: number
  first_name: string | null
  last_name: string | null
  username: string | null
  phone: string | null
  started_at: string
  last_active_at: string
  bookings_count: number
}

function formatName(u: TelegramSubscriber): string {
  const parts = [u.first_name, u.last_name].filter(Boolean)
  return parts.length > 0 ? parts.join(' ') : 'Без имени'
}

function formatDate(iso: string | null): string {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function SubscribersPage() {
  const [users, setUsers] = useState<TelegramSubscriber[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const fetchUsers = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }
    setError(null)

    try {
      const res = await fetch('/api/telegram/users')
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Не удалось загрузить подписчиков')
        return
      }
      setUsers(data.users || [])
    } catch {
      setError('Ошибка сети при загрузке подписчиков')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase().replace(/^@/, '')
    if (!q) return users

    return users.filter((u) => {
      const fullName = formatName(u).toLowerCase()
      const username = (u.username || '').toLowerCase()
      const tgId = String(u.telegram_id)
      const phone = (u.phone || '').toLowerCase()
      return (
        fullName.includes(q) ||
        username.includes(q) ||
        tgId.includes(q) ||
        phone.includes(q)
      )
    })
  }, [users, search])

  const withUsernameCount = useMemo(
    () => users.filter((u) => Boolean(u.username)).length,
    [users]
  )
  const withBookingsCount = useMemo(
    () => users.filter((u) => u.bookings_count > 0).length,
    [users]
  )

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-xl sm:text-2xl font-bold">Подписчики бота</h1>
          {!loading && (
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {users.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchUsers(true)}
            disabled={loading || refreshing}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs sm:text-sm font-medium text-foreground transition-colors hover:bg-white/5 disabled:opacity-50"
          >
            <RefreshCw className={cn('size-3.5', refreshing && 'animate-spin')} />
            Обновить
          </button>

          <Link
            href="/admin/broadcast"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Send className="size-3.5" />
            Рассылка
          </Link>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
        <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
          <Users className="size-4 sm:size-5 text-primary mb-1.5" />
          <p className="text-lg sm:text-2xl font-bold">{users.length}</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground">Всего подписчиков</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
          <ExternalLink className="size-4 sm:size-5 text-blue-500 mb-1.5" />
          <p className="text-lg sm:text-2xl font-bold">{withUsernameCount}</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground">С @username</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
          <Users className="size-4 sm:size-5 text-green-500 mb-1.5" />
          <p className="text-lg sm:text-2xl font-bold">{withBookingsCount}</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground">Оставили запись</p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4 sm:mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Поиск по имени, @username, Telegram ID или телефону…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* List */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-sm text-red-400 mb-3">{error}</p>
            <button
              type="button"
              onClick={() => fetchUsers()}
              className="rounded-full border border-border px-4 py-2 text-xs font-medium hover:bg-white/5 transition-colors"
            >
              Повторить
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <p className="p-8 text-center text-muted-foreground text-sm">
            {search.trim()
              ? 'Подписчики по запросу не найдены'
              : 'Пока нет подписчиков, нажавших /start в боте'}
          </p>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground uppercase">
                    <th className="p-4">Пользователь</th>
                    <th className="p-4">Username</th>
                    <th className="p-4">Telegram ID</th>
                    <th className="p-4">Телефон</th>
                    <th className="p-4">Записи</th>
                    <th className="p-4">Подписался</th>
                    <th className="p-4">Активность</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((user) => (
                    <tr key={user.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <p className="font-medium text-sm">{formatName(user)}</p>
                      </td>
                      <td className="p-4 text-sm">
                        {user.username ? (
                          <a
                            href={`https://t.me/${user.username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-primary hover:underline"
                          >
                            @{user.username}
                            <ExternalLink className="size-3" />
                          </a>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="p-4 text-sm font-mono text-muted-foreground">
                        {user.telegram_id}
                      </td>
                      <td className="p-4 text-sm">
                        {user.phone || <span className="text-muted-foreground">—</span>}
                      </td>
                      <td className="p-4 text-sm">
                        {user.bookings_count > 0 ? (
                          <span className="inline-block rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-500">
                            {user.bookings_count}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">0</span>
                        )}
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {formatDate(user.started_at)}
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {formatDate(user.last_active_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="lg:hidden divide-y divide-border">
              {filtered.map((user) => (
                <div key={user.id} className="p-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">{formatName(user)}</p>
                      {user.username ? (
                        <a
                          href={`https://t.me/${user.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                        >
                          @{user.username}
                          <ExternalLink className="size-3" />
                        </a>
                      ) : (
                        <p className="text-xs text-muted-foreground">без username</p>
                      )}
                    </div>
                    <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-mono text-muted-foreground">
                      ID {user.telegram_id}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted-foreground">
                    <span>Подписка: {formatDate(user.started_at)}</span>
                    {user.bookings_count > 0 && (
                      <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-medium text-green-500">
                        Записей: {user.bookings_count}
                      </span>
                    )}
                  </div>
                  {user.phone && (
                    <p className="text-xs text-muted-foreground">Тел.: {user.phone}</p>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
