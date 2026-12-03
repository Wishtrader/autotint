'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Printer, RotateCcw, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { company } from '@/lib/company'
import './price.css'

interface PriceItem {
  id: string
  title: string
  description: string
  prefix: string
  price: string
  currency: string
}

interface PriceListState {
  brand: string
  title: string
  subtitle: string
  phone: string
  footerLeft: string
  footerRight: string
  showCarImage: boolean
  items: PriceItem[]
}

const STORAGE_KEY = 'autotint-price-list-v1'

const DEFAULT_STATE: PriceListState = {
  brand: 'AUTOTINT.AUTOS',
  title: 'PRICE LIST',
  subtitle: 'ОКЛЕЙКА ПЛЁНКОЙ',
  phone: company.phone,
  footerLeft: `${company.fullAddress} · ${company.hoursShort}`,
  footerRight: 'autotint.autos',
  showCarImage: true,
  items: [
    {
      id: 'mini',
      title: 'MINI',
      description: 'Капот частично, полоса над лобовым стеклом, антиманикюр, торцы дверей',
      prefix: 'от',
      price: '660',
      currency: 'BYN',
    },
    {
      id: 'lite',
      title: 'LITE',
      description: 'Капот частично, крылья частично, полоса над лобовым стеклом, фары+ПТФ, антиманикюр, торцы дверей',
      prefix: 'от',
      price: '880',
      currency: 'BYN',
    },
    {
      id: 'lite-plus',
      title: 'LITE+',
      description:
        'Капот частично, крылья частично, полоса над лобовым стеклом, стойки лобового стекла, фары+ПТФ, антиманикюр, торцы дверей, полка заднего бампера, внутренние пороги дверей',
      prefix: 'от',
      price: '1375',
      currency: 'BYN',
    },
    {
      id: 'standart',
      title: 'STANDART',
      description:
        'Капот целиком, крылья частично, полоса над лобовым стеклом, стойки лобового стекла, фары+ПТФ, антиманикюр, торцы дверей, пороги 4 шт, полка заднего бампера',
      prefix: 'от',
      price: '1595',
      currency: 'BYN',
    },
    {
      id: 'standart-plus',
      title: 'STANDART+',
      description:
        'Капот целиком, крылья целиком, фары+ПТФ, полоса над лобовым стеклом, стойки лобового стекла, торцы дверей, антиманикюр, полка заднего бампера, внутренние пороги дверей',
      prefix: 'от',
      price: '2185',
      currency: 'BYN',
    },
    {
      id: 'premium',
      title: 'PREMIUM',
      description:
        'Капот целиком, крылья целиком, передний бампер, фары+ПТФ, зеркала, полоса над лобовым стеклом, стойки лобового стекла, торцы дверей, антиманикюр, полка заднего бампера, внутренние пороги дверей',
      prefix: 'от',
      price: '2940',
      currency: 'BYN',
    },
    {
      id: 'full',
      title: 'ПОЛНАЯ',
      description: 'Оклейка всего кузова целиком',
      prefix: 'от',
      price: '7 890',
      currency: 'BYN',
    },
    {
      id: 'full-no-roof',
      title: 'ПОЛНАЯ без крыши',
      description: 'Оклейка всего кузова, кроме крыши',
      prefix: 'от',
      price: '6 503',
      currency: 'BYN',
    },
  ],
}

export default function AdminPricePage() {
  const [state, setState] = useState<PriceListState>(DEFAULT_STATE)
  const [previewMode, setPreviewMode] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PriceListState>
        setState((prev) => ({
          ...prev,
          ...parsed,
          items: Array.isArray(parsed.items) && parsed.items.length > 0 ? parsed.items : prev.items,
        }))
      }
    } catch {
      // ignore invalid storage
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated])

  const updateHeader = (field: keyof Omit<PriceListState, 'items' | 'showCarImage'>, value: string) => {
    setState((prev) => ({ ...prev, [field]: value }))
  }

  const updateItem = (id: string, field: keyof Omit<PriceItem, 'id'>, value: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    }))
  }

  const addItem = () => {
    const newId = `custom-${Date.now()}`
    setState((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: newId,
          title: 'НОВАЯ УСЛУГА',
          description: 'Описание комплекса работ и зон оклейки',
          prefix: 'от',
          price: '500',
          currency: 'BYN',
        },
      ],
    }))
  }

  const removeItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.length <= 1 ? prev.items : prev.items.filter((item) => item.id !== id),
    }))
  }

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= state.items.length) return
    setState((prev) => {
      const next = [...prev.items]
      const [moved] = next.splice(index, 1)
      next.splice(target, 0, moved)
      return { ...prev, items: next }
    })
  }

  const handleReset = () => {
    setState(DEFAULT_STATE)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <div>
      {/* Admin toolbar (hidden when printing) */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between price-no-print">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold">Конструктор прайс-листа</h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Нажмите на любой текст или цену, чтобы отредактировать. Все изменения сохраняются автоматически.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-2 text-xs sm:text-sm font-semibold text-primary transition-colors hover:bg-primary/25"
          >
            <Plus className="size-4" />
            Добавить услугу
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode((v) => !v)}
            aria-pressed={previewMode}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-white/5"
          >
            {previewMode ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            {previewMode ? 'Режим правки' : 'Предпросмотр'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Сбросить прайс к шаблону по умолчанию"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
          >
            <RotateCcw className="size-4" />
            Сбросить
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Printer className="size-4" />
            Печать / PDF
          </button>
        </div>
      </div>

      {/* Printable Price Sheet */}
      <div className="overflow-x-auto pb-4 print:overflow-visible print:pb-0">
        <article className={cn('price-sheet', previewMode && 'price-preview')}>
          <header className="price-header">
            <div className="price-brand-row">
              <img src={company.logo} alt={company.name} className="price-logo" />
              <input
                type="text"
                value={state.brand}
                onChange={(e) => updateHeader('brand', e.target.value)}
                className="price-editable price-brand-input"
                aria-label="Название бренда"
              />
            </div>

            <input
              type="text"
              value={state.title}
              onChange={(e) => updateHeader('title', e.target.value)}
              className="price-editable price-main-title"
              aria-label="Заголовок прайса"
            />

            <input
              type="text"
              value={state.subtitle}
              onChange={(e) => updateHeader('subtitle', e.target.value)}
              className="price-editable price-subtitle"
              aria-label="Подзаголовок категории"
            />

            <input
              type="text"
              value={state.phone}
              onChange={(e) => updateHeader('phone', e.target.value)}
              className="price-editable price-phone"
              aria-label="Телефон"
            />
          </header>

          <div className="price-list">
            {state.items.map((item, idx) => (
              <div key={item.id} className="price-row">
                <div className="price-row-info">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(item.id, 'title', e.target.value)}
                    className="price-editable price-row-title"
                    aria-label="Название услуги"
                  />
                  <textarea
                    value={item.description}
                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                    rows={2}
                    className="price-editable price-row-desc"
                    aria-label="Описание услуги"
                  />
                </div>

                <div className="price-row-car">
                  {state.showCarImage && (
                    <img
                      src="/images/price-car.png"
                      alt="Porsche 911 GT3"
                      className="price-car-img"
                    />
                  )}
                </div>

                <div className="price-row-cost">
                  <input
                    type="text"
                    value={item.prefix}
                    onChange={(e) => updateItem(item.id, 'prefix', e.target.value)}
                    className="price-editable price-cost-prefix"
                    aria-label="Префикс цены"
                  />
                  <input
                    type="text"
                    value={item.price}
                    onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                    className="price-editable price-cost-value"
                    aria-label="Цена"
                  />
                  <input
                    type="text"
                    value={item.currency}
                    onChange={(e) => updateItem(item.id, 'currency', e.target.value)}
                    className="price-editable price-cost-currency"
                    aria-label="Валюта"
                  />
                </div>

                <div className="price-row-actions">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    title="Выше"
                    className="price-row-btn disabled:opacity-30"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === state.items.length - 1}
                    title="Ниже"
                    className="price-row-btn disabled:opacity-30"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={state.items.length <= 1}
                    title="Удалить строку"
                    className="price-row-btn danger disabled:opacity-30"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <footer className="price-footer">
            <input
              type="text"
              value={state.footerLeft}
              onChange={(e) => updateHeader('footerLeft', e.target.value)}
              className="price-editable price-footer-input w-2/3"
              aria-label="Адрес и режим работы"
            />
            <input
              type="text"
              value={state.footerRight}
              onChange={(e) => updateHeader('footerRight', e.target.value)}
              className="price-editable price-footer-input w-1/3 text-right"
              aria-label="Сайт"
            />
          </footer>
        </article>
      </div>
    </div>
  )
}
