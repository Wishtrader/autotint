'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Building2,
  Check,
  Copy,
  Database,
  Download,
  ExternalLink,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Pencil,
  Play,
  Search,
  Square,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  BELARUS_LOCATIONS,
  PARSER_CATEGORY_PRESETS,
  type BelarusLocation,
} from '@/lib/belarus-locations'

interface OrganizationRow {
  id?: number
  localKey: string
  name: string
  email: string | null
  emails: string[]
  representative_name: string | null
  representative_surname: string | null
  phone: string | null
  website: string | null
  address: string | null
  city: string | null
  region: string | null
  category: string | null
  source_url: string
  selected_for_kp: boolean
  created_at?: string
}

type TableFilter = 'all' | 'with_email' | 'with_rep' | 'selected'

const LOCAL_STORAGE_KEY = 'autotint_parsed_organizations_v1'

const QUICK_LOCATIONS = [
  'city:203:104', // Гомель
  'city:203:1104', // Гомельский р-н
  'region:203', // Гомельская область
  'city:207:133', // Минск
  'city:203:36', // Жлобин
  'city:203:111', // Речица
  'city:203:84', // Мозырь
]

const MIGRATION_SQL = `CREATE TABLE IF NOT EXISTS parsed_organizations (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  emails TEXT[] DEFAULT '{}',
  representative_name TEXT,
  representative_surname TEXT,
  phone TEXT,
  website TEXT,
  address TEXT,
  city TEXT,
  region TEXT,
  category TEXT,
  source_url TEXT UNIQUE,
  selected_for_kp BOOLEAN DEFAULT TRUE,
  kp_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);`

function makeLocalKey(item: { source_url?: string; name: string; email?: string | null }): string {
  if (item.source_url) return item.source_url
  return `${item.name.toLowerCase()}::${(item.email || '').toLowerCase()}`
}

function getLocationBadge(type: BelarusLocation['type']): string {
  if (type === 'oblast') return 'область'
  if (type === 'district') return 'район'
  return 'город'
}

function escapeCsvCell(value: string | null | undefined): string {
  const str = (value ?? '').replace(/\r?\n/g, ' ').trim()
  if (/[;"\n,]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export default function OrganizationsParserPage() {
  // Parser controls
  const [locationInput, setLocationInput] = useState('Гомель')
  const [selectedLocation, setSelectedLocation] = useState<BelarusLocation | null>(
    () => BELARUS_LOCATIONS.find((l) => l.id === 'city:203:104') || null
  )
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false)
  const [categoryPreset, setCategoryPreset] = useState<string>('')
  const [customKeyword, setCustomKeyword] = useState('')
  const [limit, setLimit] = useState(30)
  const [onlyWithEmail, setOnlyWithEmail] = useState(true)
  const [enrichFromWebsite, setEnrichFromWebsite] = useState(true)

  // Parsing state
  const [parsing, setParsing] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [progress, setProgress] = useState({ scanned: 0, found: 0, limit: 30 })
  const [parseError, setParseError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const locationBoxRef = useRef<HTMLDivElement>(null)

  // Organizations data & persistence
  const [organizations, setOrganizations] = useState<OrganizationRow[]>([])
  const [loadingList, setLoadingList] = useState(true)
  const [dbReady, setDbReady] = useState(true)
  const [showMigrationSql, setShowMigrationSql] = useState(false)

  // Table filter & inline edit
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<TableFilter>('all')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [editingKey, setEditingKey] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState({
    email: '',
    representative_surname: '',
    representative_name: '',
  })
  const [confirmClear, setConfirmClear] = useState(false)

  // Close location dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (locationBoxRef.current && !locationBoxRef.current.contains(e.target as Node)) {
        setLocationDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Load saved organizations from DB (with localStorage fallback if migration hasn't run yet)
  useEffect(() => {
    const load = async () => {
      setLoadingList(true)
      try {
        const res = await fetch('/api/admin/organizations')
        const data = await res.json()
        if (res.ok && data.dbReady) {
          setDbReady(true)
          const rows: OrganizationRow[] = (data.organizations || []).map(
            (r: Omit<OrganizationRow, 'localKey'>) => ({
              ...r,
              emails: Array.isArray(r.emails) ? r.emails : r.email ? [r.email] : [],
              localKey: makeLocalKey(r),
            })
          )
          setOrganizations(rows)
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(rows))
          return
        }
        if (data.dbReady === false) {
          setDbReady(false)
        }
      } catch {
        // Fallback to localStorage
      } finally {
        setLoadingList(false)
      }

      try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) setOrganizations(parsed)
        }
      } catch {
        // Ignore corrupt localStorage
      }
    }

    load()
  }, [])

  const syncLocalStorage = useCallback((rows: OrganizationRow[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(rows))
    } catch {
      // Ignore quota errors
    }
  }, [])

  const persistBatchToDb = useCallback(
    async (items: OrganizationRow[]) => {
      if (items.length === 0) return
      try {
        const res = await fetch('/api/admin/organizations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items }),
        })
        const data = await res.json()
        if (data.dbReady === false) {
          setDbReady(false)
          return
        }
        if (res.ok && Array.isArray(data.organizations)) {
          setDbReady(true)
          const byKey = new Map<string, OrganizationRow>()
          for (const saved of data.organizations) {
            const key = makeLocalKey(saved)
            byKey.set(key, {
              ...saved,
              emails: Array.isArray(saved.emails) ? saved.emails : saved.email ? [saved.email] : [],
              localKey: key,
            })
          }
          setOrganizations((prev) => {
            const next = prev.map((row) => byKey.get(row.localKey) || row)
            syncLocalStorage(next)
            return next
          })
        }
      } catch {
        // Keep local data
      }
    },
    [syncLocalStorage]
  )

  const filteredLocations = useMemo(() => {
    const q = locationInput.trim().toLowerCase().replace(/ё/g, 'е')
    if (!q) return BELARUS_LOCATIONS.slice(0, 40)
    return BELARUS_LOCATIONS.filter((loc) =>
      loc.name.toLowerCase().replace(/ё/g, 'е').includes(q) ||
      loc.regionName.toLowerCase().replace(/ё/g, 'е').includes(q)
    ).slice(0, 40)
  }, [locationInput])

  const handleSelectLocation = (loc: BelarusLocation) => {
    setSelectedLocation(loc)
    setLocationInput(loc.name)
    setLocationDropdownOpen(false)
  }

  const handleQuickLocation = (id: string) => {
    const loc = BELARUS_LOCATIONS.find((l) => l.id === id)
    if (loc) handleSelectLocation(loc)
  }

  const handleStartParse = async () => {
    const locQuery = locationInput.trim()
    if (!selectedLocation && !locQuery) {
      setParseError('Укажите город, район или область Беларуси')
      return
    }

    setParsing(true)
    setParseError(null)
    setProgress({ scanned: 0, found: 0, limit })
    setStatusMessage('Запускаем парсинг…')

    const controller = new AbortController()
    abortRef.current = controller

    const keyword = customKeyword.trim() || categoryPreset
    const newlyParsed: OrganizationRow[] = []

    try {
      const res = await fetch('/api/admin/organizations/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locationId: selectedLocation?.id,
          locationQuery: locQuery,
          keyword,
          limit,
          onlyWithEmail,
          enrichFromWebsite,
        }),
        signal: controller.signal,
      })

      if (!res.ok || !res.body) {
        const errData = await res.json().catch(() => ({}))
        setParseError(errData.error || 'Не удалось запустить парсер')
        setParsing(false)
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (!line.trim()) continue
          try {
            const evt = JSON.parse(line)
            if (evt.type === 'status') {
              setStatusMessage(evt.message)
            } else if (evt.type === 'progress') {
              setProgress({
                scanned: evt.scanned,
                found: evt.found,
                limit: evt.limit,
              })
            } else if (evt.type === 'item' && evt.item) {
              const row: OrganizationRow = {
                ...evt.item,
                localKey: makeLocalKey(evt.item),
                selected_for_kp: Boolean(evt.item.email),
                created_at: new Date().toISOString(),
              }
              newlyParsed.push(row)
              setOrganizations((prev) => {
                const idx = prev.findIndex((p) => p.localKey === row.localKey)
                const next =
                  idx >= 0
                    ? prev.map((p, i) => (i === idx ? { ...p, ...row, id: p.id } : p))
                    : [row, ...prev]
                syncLocalStorage(next)
                return next
              })
            } else if (evt.type === 'done') {
              setStatusMessage(
                `Готово: найдено ${evt.totalFound} орг. (проверено карточек: ${evt.totalScanned})`
              )
            } else if (evt.type === 'error') {
              setParseError(evt.message)
            }
          } catch {
            // Skip malformed NDJSON chunk
          }
        }
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        setStatusMessage(`Остановлено. Добавлено организаций: ${newlyParsed.length}`)
      } else {
        setParseError('Ошибка соединения при парсинге')
      }
    } finally {
      setParsing(false)
      abortRef.current = null
      if (newlyParsed.length > 0) {
        await persistBatchToDb(newlyParsed)
      }
    }
  }

  const handleStopParse = () => {
    abortRef.current?.abort()
  }

  const handleToggleSelect = async (row: OrganizationRow) => {
    const nextVal = !row.selected_for_kp
    setOrganizations((prev) => {
      const next = prev.map((r) =>
        r.localKey === row.localKey ? { ...r, selected_for_kp: nextVal } : r
      )
      syncLocalStorage(next)
      return next
    })

    if (row.id && dbReady) {
      await fetch('/api/admin/organizations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: row.id, selected_for_kp: nextVal }),
      }).catch(() => null)
    }
  }

  const handleSelectAllFiltered = async (selected: boolean) => {
    const targetKeys = new Set(
      filtered.filter((r) => !selected || Boolean(r.email)).map((r) => r.localKey)
    )
    const idsToUpdate: number[] = []

    setOrganizations((prev) => {
      const next = prev.map((r) => {
        if (!targetKeys.has(r.localKey)) return r
        if (r.id) idsToUpdate.push(r.id)
        return { ...r, selected_for_kp: selected }
      })
      syncLocalStorage(next)
      return next
    })

    if (idsToUpdate.length > 0 && dbReady) {
      await fetch('/api/admin/organizations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: idsToUpdate, selected_for_kp: selected }),
      }).catch(() => null)
    }
  }

  const startEditing = (row: OrganizationRow) => {
    setEditingKey(row.localKey)
    setEditDraft({
      email: row.email || '',
      representative_surname: row.representative_surname || '',
      representative_name: row.representative_name || '',
    })
  }

  const saveEditing = async (row: OrganizationRow) => {
    const email = editDraft.email.trim().toLowerCase() || null
    const representative_surname = editDraft.representative_surname.trim() || null
    const representative_name = editDraft.representative_name.trim() || null
    const emails = email
      ? Array.from(new Set([email, ...row.emails]))
      : row.emails

    setOrganizations((prev) => {
      const next = prev.map((r) =>
        r.localKey === row.localKey
          ? {
              ...r,
              email,
              emails,
              representative_surname,
              representative_name,
            }
          : r
      )
      syncLocalStorage(next)
      return next
    })
    setEditingKey(null)

    if (row.id && dbReady) {
      await fetch('/api/admin/organizations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: row.id,
          email,
          representative_surname,
          representative_name,
        }),
      }).catch(() => null)
    }
  }

  const handleSwitchPrimaryEmail = async (row: OrganizationRow, nextEmail: string) => {
    setOrganizations((prev) => {
      const next = prev.map((r) =>
        r.localKey === row.localKey ? { ...r, email: nextEmail } : r
      )
      syncLocalStorage(next)
      return next
    })

    if (row.id && dbReady) {
      await fetch('/api/admin/organizations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: row.id, email: nextEmail }),
      }).catch(() => null)
    }
  }

  const handleDeleteRow = async (row: OrganizationRow) => {
    setOrganizations((prev) => {
      const next = prev.filter((r) => r.localKey !== row.localKey)
      syncLocalStorage(next)
      return next
    })
    if (row.id && dbReady) {
      await fetch('/api/admin/organizations', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: row.id }),
      }).catch(() => null)
    }
  }

  const handleClearAll = async () => {
    setOrganizations([])
    syncLocalStorage([])
    setConfirmClear(false)
    if (dbReady) {
      await fetch('/api/admin/organizations', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scope: 'all' }),
      }).catch(() => null)
    }
  }

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1500)
    } catch {
      // ignore clipboard errors
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return organizations.filter((org) => {
      if (filter === 'with_email' && !org.email) return false
      if (filter === 'with_rep' && !org.representative_surname && !org.representative_name) {
        return false
      }
      if (filter === 'selected' && !org.selected_for_kp) return false
      if (!q) return true

      const haystack = [
        org.name,
        org.email,
        org.representative_surname,
        org.representative_name,
        org.city,
        org.region,
        org.address,
        org.phone,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return haystack.includes(q)
    })
  }, [organizations, search, filter])

  const stats = useMemo(() => {
    const withEmail = organizations.filter((o) => Boolean(o.email)).length
    const withRep = organizations.filter((o) =>
      Boolean(o.representative_surname || o.representative_name)
    ).length
    const selectedForKp = organizations.filter((o) => o.selected_for_kp && Boolean(o.email)).length
    return {
      total: organizations.length,
      withEmail,
      withRep,
      selectedForKp,
    }
  }, [organizations])

  const handleExportCsv = () => {
    const rowsToExport = filtered.length > 0 ? filtered : organizations
    if (rowsToExport.length === 0) return

    const header = [
      'Название организации',
      'Email',
      'Доп. Email',
      'Фамилия представителя',
      'ФИО представителя',
      'Телефон',
      'Город',
      'Область',
      'Адрес',
      'Сайт',
      'Выбрана для КП',
      'Источник',
    ]

    const lines = [
      header.join(';'),
      ...rowsToExport.map((o) =>
        [
          o.name,
          o.email,
          o.emails.filter((e) => e !== o.email).join(', '),
          o.representative_surname,
          o.representative_name,
          o.phone,
          o.city,
          o.region,
          o.address,
          o.website,
          o.selected_for_kp ? 'Да' : 'Нет',
          o.source_url,
        ]
          .map(escapeCsvCell)
          .join(';')
      ),
    ]

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
      type: 'text/csv;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `organizations-belarus-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-xl sm:text-2xl font-bold">
              Парсер организаций (РБ)
            </h1>
            {!loadingList && (
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {organizations.length}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Сбор организаций по городу, району или области Беларуси для будущей рассылки КП
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={organizations.length === 0}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs sm:text-sm font-medium text-foreground transition-colors hover:bg-white/5 disabled:opacity-40"
          >
            <Download className="size-3.5" />
            Экспорт CSV
          </button>

          {organizations.length > 0 &&
            (confirmClear ? (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs">
                <span className="text-red-400">Очистить всё?</span>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="font-semibold text-red-400 hover:underline"
                >
                  Да
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-muted-foreground hover:text-foreground ml-1"
                >
                  Нет
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:text-red-400 hover:border-red-500/40"
              >
                <Trash2 className="size-3.5" />
                Очистить
              </button>
            ))}
        </div>
      </div>

      {/* Optional Supabase table notice */}
      {!dbReady && (
        <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-start gap-2.5">
              <Database className="size-4 text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-yellow-300">
                  Таблица <code className="font-mono">parsed_organizations</code> ещё не создана в Supabase
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Данные сохраняются локально в браузере. Примените миграцию{' '}
                  <code className="font-mono">20261201_add_parsed_organizations.sql</code>, чтобы база хранилась в облаке для рассылки КП.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowMigrationSql((v) => !v)}
              className="shrink-0 rounded-full border border-yellow-500/40 px-3 py-1.5 text-xs font-medium text-yellow-300 hover:bg-yellow-500/10 transition-colors"
            >
              {showMigrationSql ? 'Скрыть SQL' : 'Показать SQL'}
            </button>
          </div>
          {showMigrationSql && (
            <div className="mt-3 relative">
              <pre className="rounded-lg bg-black/50 p-3 text-[11px] font-mono text-foreground overflow-x-auto">
                {MIGRATION_SQL}
              </pre>
              <button
                type="button"
                onClick={() => copyText(MIGRATION_SQL, 'sql')}
                className="absolute top-2 right-2 rounded-md bg-white/10 px-2 py-1 text-[11px] hover:bg-white/20"
              >
                {copiedKey === 'sql' ? 'Скопировано' : 'Копировать SQL'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Parser Controls Card */}
      <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
          {/* Location combobox */}
          <div ref={locationBoxRef} className="relative min-w-0 md:col-span-2 xl:col-span-1">
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              Город, район или область РБ
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-primary" />
              <input
                type="text"
                value={locationInput}
                onFocus={() => setLocationDropdownOpen(true)}
                onChange={(e) => {
                  setLocationInput(e.target.value)
                  setSelectedLocation(null)
                  setLocationDropdownOpen(true)
                }}
                placeholder="Например: Гомель, Жлобинский р-н, Минск…"
                className="input pl-9 pr-8 py-2.5 text-sm"
              />
              {locationInput && (
                <button
                  type="button"
                  onClick={() => {
                    setLocationInput('')
                    setSelectedLocation(null)
                    setLocationDropdownOpen(true)
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            {locationDropdownOpen && filteredLocations.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 max-h-64 overflow-y-auto rounded-xl border border-border bg-card shadow-2xl p-1">
                {filteredLocations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                      selectedLocation?.id === loc.id
                        ? 'bg-primary/15 text-primary'
                        : 'hover:bg-white/5 text-foreground'
                    )}
                  >
                    <span className="truncate font-medium">{loc.name}</span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      {getLocationBadge(loc.type)}
                      {loc.type !== 'oblast' ? ` · ${loc.regionName.replace(' область', '')}` : ''}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category preset */}
          <div className="min-w-0">
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              Сфера деятельности
            </label>
            <select
              value={categoryPreset}
              onChange={(e) => setCategoryPreset(e.target.value)}
              className="input py-2.5 text-sm"
            >
              {PARSER_CATEGORY_PRESETS.map((p) => (
                <option key={p.label} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Custom keyword */}
          <div className="min-w-0">
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              Ключевое слово (необязательно)
            </label>
            <input
              type="text"
              value={customKeyword}
              onChange={(e) => setCustomKeyword(e.target.value)}
              placeholder="Напр.: автосервис, логистика, такси…"
              className="input py-2.5 text-sm"
            />
          </div>

          {/* Limit & Run */}
          <div className="min-w-0 flex flex-col justify-between">
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              Макс. организаций за запуск
            </label>
            <div className="flex items-center gap-2 min-w-0">
              <select
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
                disabled={parsing}
                className="input py-2.5 px-3 text-sm w-24 shrink-0"
              >
                <option value={15}>15</option>
                <option value={30}>30</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>

              {parsing ? (
                <button
                  type="button"
                  onClick={handleStopParse}
                  className="min-w-0 flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-500/90 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-red-500"
                >
                  <Square className="size-3.5 fill-current shrink-0" />
                  Стоп
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStartParse}
                  className="min-w-0 flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground whitespace-nowrap transition-colors hover:bg-primary/90"
                >
                  <Play className="size-3.5 fill-current shrink-0" />
                  Спарсить
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Quick location pills & parser checkboxes */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between pt-1 border-t border-border/60">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-muted-foreground mr-1">Быстрый выбор:</span>
            {QUICK_LOCATIONS.map((id) => {
              const loc = BELARUS_LOCATIONS.find((l) => l.id === id)
              if (!loc) return null
              const active = selectedLocation?.id === loc.id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleQuickLocation(id)}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-xs transition-colors',
                    active
                      ? 'bg-primary/15 text-primary font-medium'
                      : 'bg-white/5 text-muted-foreground hover:text-foreground'
                  )}
                >
                  {loc.name}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyWithEmail}
                onChange={(e) => setOnlyWithEmail(e.target.checked)}
                className="rounded border-border accent-primary"
              />
              <span>Только с email</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={enrichFromWebsite}
                onChange={(e) => setEnrichFromWebsite(e.target.checked)}
                className="rounded border-border accent-primary"
              />
              <span>Искать фамилию представителя на сайте компании</span>
            </label>
          </div>
        </div>

        {/* Progress / Status */}
        {(parsing || statusMessage || parseError) && (
          <div className="space-y-2 pt-2 border-t border-border/60">
            {parseError && (
              <p className="text-xs sm:text-sm text-red-400">{parseError}</p>
            )}
            {statusMessage && (
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  {parsing && <Loader2 className="size-3.5 animate-spin text-primary" />}
                  {statusMessage}
                </span>
                {progress.limit > 0 && (
                  <span className="font-mono">
                    {progress.found} / {progress.limit}
                  </span>
                )}
              </div>
            )}
            {parsing && (
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((progress.found / Math.max(1, progress.limit)) * 100))}%`,
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
        <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
          <Building2 className="size-4 sm:size-5 text-primary mb-1.5" />
          <p className="text-lg sm:text-2xl font-bold">{stats.total}</p>
          <p className="text-[11px] sm:text-xs text-muted-foreground">Всего организаций</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
          <Mail className="size-4 sm:size-5 text-green-500 mb-1.5" />
          <p className="text-lg sm:text-2xl font-bold">{stats.withEmail}</p>
          <p className="text-[11px] sm:text-xs text-muted-foreground">С email</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
          <UserCheck className="size-4 sm:size-5 text-blue-400 mb-1.5" />
          <p className="text-lg sm:text-2xl font-bold">{stats.withRep}</p>
          <p className="text-[11px] sm:text-xs text-muted-foreground">С представителем</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
          <Check className="size-4 sm:size-5 text-primary mb-1.5" />
          <p className="text-lg sm:text-2xl font-bold">{stats.selectedForKp}</p>
          <p className="text-[11px] sm:text-xs text-muted-foreground">Выбрано для рассылки КП</p>
        </div>
      </div>

      {/* Search + Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Поиск по названию, email, фамилии представителя, городу…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-10 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'Все' },
              { id: 'with_email', label: 'С email' },
              { id: 'with_rep', label: 'С представителем' },
              { id: 'selected', label: 'Для КП' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                filter === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-card text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table / Empty state */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {loadingList ? (
          <div className="flex items-center justify-center py-20">
            <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Building2 className="size-8 text-muted-foreground/60 mx-auto" />
            <p className="text-sm text-muted-foreground">
              {organizations.length === 0
                ? 'Список организаций пуст. Выберите город, район или область Беларуси и нажмите «Спарсить».'
                : 'Организации по выбранному фильтру не найдены.'}
            </p>
          </div>
        ) : (
          <>
            {/* Bulk select bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5 text-xs text-muted-foreground bg-white/[0.02]">
              <span>Показано: {filtered.length}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectAllFiltered(true)}
                  className="text-primary hover:underline"
                >
                  Выбрать все с email для КП
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectAllFiltered(false)}
                  className="hover:text-foreground"
                >
                  Снять выбор
                </button>
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground uppercase">
                    <th className="p-4 w-10">КП</th>
                    <th className="p-4">Название организации</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Представитель (фамилия / ФИО)</th>
                    <th className="p-4">Город / Адрес</th>
                    <th className="p-4 w-24 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((org) => {
                    const isEditing = editingKey === org.localKey
                    return (
                      <tr key={org.localKey} className="hover:bg-white/5 transition-colors align-top">
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={org.selected_for_kp}
                            onChange={() => handleToggleSelect(org)}
                            title="Включить в будущую рассылку КП"
                            className="mt-1 rounded border-border accent-primary cursor-pointer"
                          />
                        </td>

                        <td className="p-4 max-w-[300px]">
                          <p className="font-medium text-sm leading-snug">{org.name}</p>
                          {org.category && (
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                              {org.category}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs">
                            {org.website && (
                              <a
                                href={org.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-primary hover:underline"
                              >
                                <Globe className="size-3" />
                                {org.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                              </a>
                            )}
                            <a
                              href={org.source_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                            >
                              Источник
                              <ExternalLink className="size-3" />
                            </a>
                          </div>
                        </td>

                        <td className="p-4 min-w-[220px]">
                          {isEditing ? (
                            <input
                              type="email"
                              value={editDraft.email}
                              onChange={(e) =>
                                setEditDraft((d) => ({ ...d, email: e.target.value }))
                              }
                              placeholder="email@company.by"
                              className="input py-1.5 px-2.5 text-xs"
                            />
                          ) : org.email ? (
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-1.5">
                                <a
                                  href={`mailto:${org.email}`}
                                  className="text-sm font-medium text-green-400 hover:underline break-all"
                                >
                                  {org.email}
                                </a>
                                <button
                                  type="button"
                                  onClick={() => copyText(org.email!, org.localKey)}
                                  title="Копировать email"
                                  className="text-muted-foreground hover:text-foreground shrink-0"
                                >
                                  {copiedKey === org.localKey ? (
                                    <Check className="size-3.5 text-green-400" />
                                  ) : (
                                    <Copy className="size-3.5" />
                                  )}
                                </button>
                              </div>
                              {org.emails.length > 1 && (
                                <div className="flex flex-wrap gap-1">
                                  {org.emails
                                    .filter((e) => e !== org.email)
                                    .slice(0, 3)
                                    .map((alt) => (
                                      <button
                                        key={alt}
                                        type="button"
                                        onClick={() => handleSwitchPrimaryEmail(org, alt)}
                                        title="Сделать основным email"
                                        className="rounded-md bg-white/5 px-1.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground hover:bg-white/10"
                                      >
                                        {alt}
                                      </button>
                                    ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">Не найден</span>
                          )}
                        </td>

                        <td className="p-4 min-w-[210px]">
                          {isEditing ? (
                            <div className="space-y-1.5">
                              <input
                                type="text"
                                value={editDraft.representative_surname}
                                onChange={(e) =>
                                  setEditDraft((d) => ({
                                    ...d,
                                    representative_surname: e.target.value,
                                  }))
                                }
                                placeholder="Фамилия (напр. Иванов)"
                                className="input py-1.5 px-2.5 text-xs"
                              />
                              <input
                                type="text"
                                value={editDraft.representative_name}
                                onChange={(e) =>
                                  setEditDraft((d) => ({
                                    ...d,
                                    representative_name: e.target.value,
                                  }))
                                }
                                placeholder="Полное ФИО (необяз.)"
                                className="input py-1.5 px-2.5 text-xs"
                              />
                            </div>
                          ) : org.representative_surname || org.representative_name ? (
                            <div>
                              {org.representative_surname && (
                                <span className="inline-block rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-400">
                                  {org.representative_surname}
                                </span>
                              )}
                              {org.representative_name &&
                                org.representative_name !== org.representative_surname && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {org.representative_name}
                                  </p>
                                )}
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </td>

                        <td className="p-4 max-w-[240px]">
                          <p className="text-sm">
                            {org.city || org.region || <span className="text-muted-foreground">—</span>}
                          </p>
                          {org.address && (
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                              {org.address}
                            </p>
                          )}
                          {org.phone && (
                            <p className="text-xs text-muted-foreground mt-1 font-mono">
                              {org.phone}
                            </p>
                          )}
                        </td>

                        <td className="p-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            {isEditing ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => saveEditing(org)}
                                  title="Сохранить"
                                  className="rounded-lg p-1.5 text-green-400 hover:bg-green-500/10"
                                >
                                  <Check className="size-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingKey(null)}
                                  title="Отмена"
                                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-white/10"
                                >
                                  <X className="size-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => startEditing(org)}
                                  title="Редактировать email / представителя"
                                  className="rounded-lg p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/10"
                                >
                                  <Pencil className="size-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteRow(org)}
                                  title="Удалить"
                                  className="rounded-lg p-1.5 text-muted-foreground hover:text-red-400 hover:bg-red-500/10"
                                >
                                  <Trash2 className="size-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="lg:hidden divide-y divide-border">
              {filtered.map((org) => {
                const isEditing = editingKey === org.localKey
                return (
                  <div key={org.localKey} className="p-4 space-y-2.5 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <label className="flex items-start gap-2.5 min-w-0 flex-1">
                        <input
                          type="checkbox"
                          checked={org.selected_for_kp}
                          onChange={() => handleToggleSelect(org)}
                          className="mt-1 rounded border-border accent-primary shrink-0"
                        />
                        <span className="font-medium text-sm leading-snug break-words min-w-0">
                          {org.name}
                        </span>
                      </label>
                      <div className="flex items-center gap-0.5 shrink-0">
                        {isEditing ? (
                          <>
                            <button
                              type="button"
                              onClick={() => saveEditing(org)}
                              title="Сохранить"
                              className="p-1.5 text-green-400 hover:bg-green-500/10 rounded-lg"
                            >
                              <Check className="size-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingKey(null)}
                              title="Отмена"
                              className="p-1.5 text-muted-foreground hover:bg-white/10 rounded-lg"
                            >
                              <X className="size-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => startEditing(org)}
                              title="Редактировать"
                              className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg"
                            >
                              <Pencil className="size-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteRow(org)}
                              title="Удалить"
                              className="p-1.5 text-muted-foreground hover:text-red-400 rounded-lg"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="pl-6 space-y-1.5 text-xs min-w-0">
                      {isEditing ? (
                        <div className="space-y-2">
                          <input
                            type="email"
                            value={editDraft.email}
                            onChange={(e) =>
                              setEditDraft((d) => ({ ...d, email: e.target.value }))
                            }
                            placeholder="email@company.by"
                            className="input py-1.5 px-2.5 text-xs"
                          />
                          <input
                            type="text"
                            value={editDraft.representative_surname}
                            onChange={(e) =>
                              setEditDraft((d) => ({
                                ...d,
                                representative_surname: e.target.value,
                              }))
                            }
                            placeholder="Фамилия представителя"
                            className="input py-1.5 px-2.5 text-xs"
                          />
                          <input
                            type="text"
                            value={editDraft.representative_name}
                            onChange={(e) =>
                              setEditDraft((d) => ({
                                ...d,
                                representative_name: e.target.value,
                              }))
                            }
                            placeholder="Полное ФИО (необяз.)"
                            className="input py-1.5 px-2.5 text-xs"
                          />
                        </div>
                      ) : (
                        <>
                          {org.email ? (
                            <div className="flex items-center gap-1.5 min-w-0">
                              <a
                                href={`mailto:${org.email}`}
                                className="text-green-400 font-medium break-all"
                              >
                                {org.email}
                              </a>
                              <button
                                type="button"
                                onClick={() => copyText(org.email!, org.localKey)}
                                title="Копировать email"
                                className="text-muted-foreground hover:text-foreground shrink-0"
                              >
                                {copiedKey === org.localKey ? (
                                  <Check className="size-3.5 text-green-400" />
                                ) : (
                                  <Copy className="size-3.5" />
                                )}
                              </button>
                            </div>
                          ) : (
                            <p className="text-muted-foreground">Email не найден</p>
                          )}

                          {(org.representative_surname || org.representative_name) && (
                            <p className="text-blue-400 break-words">
                              Представитель: {org.representative_name || org.representative_surname}
                            </p>
                          )}
                        </>
                      )}

                      {(org.city || org.address) && (
                        <p className="text-muted-foreground break-words">
                          {org.address || org.city}
                        </p>
                      )}

                      {org.phone && (
                        <p className="text-muted-foreground font-mono">{org.phone}</p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {org.website && (
                          <a
                            href={org.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            Сайт
                          </a>
                        )}
                        <a
                          href={org.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          Источник
                        </a>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
