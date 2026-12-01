'use client'

import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, Highlighter, Printer, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { company } from '@/lib/company'
import './kp.css'

interface EstimateRow {
  id: number
  car: string
  service: string
  qty: string
  price: string
  disc: string
}

const INITIAL_ROWS: EstimateRow[] = [
  {
    id: 1,
    car: '[Volkswagen Polo / седан]',
    service: '[Классическая тонировка]',
    qty: '3',
    price: '250',
    disc: '5',
  },
  {
    id: 2,
    car: '[Коммерческий авто]',
    service: '[Атермальная плёнка]',
    qty: '2',
    price: '250',
    disc: '5',
  },
]

function parseNum(text: string): number | null {
  const cleaned = text.replace(/\s+/g, '').replace(',', '.')
  const val = parseFloat(cleaned)
  return Number.isFinite(val) ? val : null
}

function formatMoney(num: number): string {
  return num.toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function EditableText({
  initialValue,
  as = 'span',
  className,
  onChange,
}: {
  initialValue: string
  as?: 'span' | 'div' | 'td'
  className?: string
  onChange?: (val: string) => void
}) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = initialValue
    }
    // Intentionally initialize once per mount so live typing never resets the caret
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleInput = (e: React.FormEvent<HTMLElement>) => {
    onChange?.(e.currentTarget.textContent ?? '')
  }

  if (as === 'td') {
    return (
      <td
        ref={ref as React.RefObject<HTMLTableCellElement>}
        contentEditable
        suppressContentEditableWarning
        className={className}
        onInput={handleInput}
      />
    )
  }

  if (as === 'div') {
    return (
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        contentEditable
        suppressContentEditableWarning
        className={className}
        onInput={handleInput}
      />
    )
  }

  return (
    <span
      ref={ref as React.RefObject<HTMLSpanElement>}
      contentEditable
      suppressContentEditableWarning
      className={className}
      onInput={handleInput}
    />
  )
}

export default function AdminKpPage() {
  const [showEstimate, setShowEstimate] = useState(true)
  const [hideHighlights, setHideHighlights] = useState(false)
  const [rows, setRows] = useState<EstimateRow[]>(INITIAL_ROWS)
  const [resetSeed, setResetSeed] = useState(0)
  const nextRowId = useRef(3)

  const addEstimateRow = () => {
    const id = nextRowId.current++
    setRows((prev) => [
      ...prev,
      {
        id,
        car: '[Марка / модель авто]',
        service: '[Услуга]',
        qty: '1',
        price: '250',
        disc: '0',
      },
    ])
  }

  const removeRow = (id: number) => {
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((r) => r.id !== id)))
  }

  const updateRowField = (id: number, field: keyof Omit<EstimateRow, 'id'>, value: string) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)))
  }

  const handleReset = () => {
    nextRowId.current = INITIAL_ROWS.length + 1
    setRows(INITIAL_ROWS)
    setShowEstimate(true)
    setHideHighlights(false)
    setResetSeed((s) => s + 1)
  }

  let totalQty = 0
  let totalSum = 0

  const calculatedRows = rows.map((row) => {
    const qty = parseNum(row.qty)
    const price = parseNum(row.price)
    const disc = parseNum(row.disc) ?? 0

    if (qty !== null) totalQty += qty

    let rowTotalText = '—'
    if (qty !== null && price !== null) {
      const line = qty * price * (1 - Math.min(Math.max(disc, 0), 100) / 100)
      totalSum += line
      rowTotalText = formatMoney(line)
    }

    return { row, rowTotalText }
  })

  const workflowNum = showEstimate ? 4 : 3
  const termsNum = showEstimate ? 5 : 4

  return (
    <div>
      {/* Admin page header & toolbar (hidden when printing) */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between print:hidden">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold">Коммерческое предложение</h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Нажмите на любое подсвеченное поле <strong className="text-foreground">[в скобках]</strong> или ячейку расчёта, чтобы отредактировать перед печатью.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEstimate((v) => !v)}
            aria-pressed={!showEstimate}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors',
              showEstimate
                ? 'border-border bg-card text-foreground hover:bg-white/5'
                : 'border-primary/50 bg-primary/15 text-primary hover:bg-primary/20'
            )}
          >
            {showEstimate ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            {showEstimate ? 'Скрыть индивидуальный расчёт' : 'Показать индивидуальный расчёт'}
          </button>

          <button
            type="button"
            onClick={() => setHideHighlights((v) => !v)}
            aria-pressed={hideHighlights}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-white/5"
          >
            <Highlighter className="size-4" />
            {hideHighlights ? 'Показать подсветку полей' : 'Скрыть подсветку полей'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Сбросить правки к исходному шаблону"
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

      {/* Scroll wrapper on narrow screens; unclipped on print */}
      <div className="overflow-x-auto pb-4 print:overflow-visible print:pb-0">
        <article
          key={resetSeed}
          className={cn('kp-sheet', hideHighlights && 'kp-hide-highlights')}
        >
          {/* HEADER */}
          <header className="kp-hero-header kp-avoid-break">
            <div className="kp-header-top">
              <div className="kp-brand-lockup">
                <img
                  className="kp-brand-mark"
                  src={company.logo}
                  alt="AutoTint.Autos"
                />
                <div>
                  <div className="kp-brand-name">
                    AutoTint<span>.Autos</span>
                  </div>
                  <div className="kp-brand-sub">Премиальная тонировка, защита кузова и детейлинг</div>
                </div>
              </div>

              <div className="kp-header-contacts">
                <div><strong>{company.fullAddress}</strong></div>
                <div>
                  Тел.: <strong>{company.phone}</strong> · E-mail: <strong>{company.email}</strong>
                </div>
                <div>
                  {company.hoursShort} · <a href="https://autotint.autos">autotint.autos</a>
                </div>
              </div>
            </div>

            <div className="kp-doc-title-row">
              <div>
                <div className="kp-doc-kicker">Корпоративное обслуживание автопарков</div>
                <h2 className="kp-doc-title">Коммерческое предложение</h2>
              </div>

              <div className="kp-doc-meta-box">
                <span className="kp-lbl">Исх. №:</span>
                <EditableText initialValue="[001/2026]" />
                <span className="kp-lbl">Дата:</span>
                <EditableText initialValue="[01.12.2026]" />
                <span className="kp-lbl">Действительно до:</span>
                <EditableText initialValue="[31.12.2026]" />
              </div>
            </div>
          </header>

          {/* CONTENT */}
          <div className="kp-content">
            <div className="kp-recipient-bar kp-avoid-break">
              <div className="kp-recipient-item">
                <div className="kp-field-label">Организация-получатель</div>
                <EditableText
                  as="div"
                  className="kp-field-val"
                  initialValue="[ООО / ОАО / ИП «Наименование организации»]"
                />
              </div>
              <div className="kp-recipient-item">
                <div className="kp-field-label">Кому (ФИО, должность)</div>
                <EditableText
                  as="div"
                  className="kp-field-val"
                  initialValue="[Директору / Руководителю автопарка И.О. Фамилия]"
                />
              </div>
            </div>

            <p className="kp-intro-text">
              Студия <strong>AutoTint.Autos</strong> (г. Гомель) предлагает вашей организации комплексное обслуживание служебного, коммерческого и представительского транспорта по договору и безналичному расчёту: профессиональную тонировку и бронирование стёкол, защиту ЛКП антигравийной плёнкой, оклейку, полировку и детейлинг-уход.
            </p>

            {/* SECTION 1: ADVANTAGES */}
            <section className="kp-section kp-avoid-break">
              <div className="kp-section-header">
                <h3 className="kp-section-title">
                  <span className="kp-section-num">1</span> Почему организации работают с нами
                </h3>
                <span className="kp-section-note">Стандарты сервиса AutoTint.Autos</span>
              </div>

              <div className="kp-benefits-grid">
                <div className="kp-kpi-card">
                  <div className="kp-kpi-val">с 2025 г.</div>
                  <div className="kp-kpi-lbl">Опыт работы</div>
                  <div className="kp-kpi-desc">Работаем с автомобилями всех марок и классов в Гомеле.</div>
                </div>
                <div className="kp-kpi-card">
                  <div className="kp-kpi-val">200+</div>
                  <div className="kp-kpi-lbl">Авто обслужено</div>
                  <div className="kp-kpi-desc">Подтверждённое качество и рейтинг 4.9 из 5 по отзывам.</div>
                </div>
                <div className="kp-kpi-card">
                  <div className="kp-kpi-val">от 1 года</div>
                  <div className="kp-kpi-lbl">Гарантия</div>
                  <div className="kp-kpi-desc">Официальная гарантия на плёнку и работу мастера.</div>
                </div>
                <div className="kp-kpi-card">
                  <div className="kp-kpi-val">1.5 часа</div>
                  <div className="kp-kpi-lbl">Средний срок</div>
                  <div className="kp-kpi-desc">Минимальный простой техники — работаем в день заезда.</div>
                </div>
              </div>

              <ul className="kp-b2b-bullets">
                <li><strong>Безналичный расчёт и документооборот:</strong> договор, счёт на оплату, акт выполненных работ.</li>
                <li><strong>Подбор по ГОСТ и ПДД РБ:</strong> сертифицированные атермальные и классические плёнки.</li>
                <li><strong>Чистый отапливаемый бокс:</strong> стабильное качество нанесения в любое время года.</li>
                <li><strong>Приоритетная запись автопарков:</strong> согласованный график приёмки без очередей.</li>
              </ul>
            </section>

            {/* SECTION 2: SERVICES & PRICING */}
            <section className="kp-section">
              <div className="kp-section-header">
                <h3 className="kp-section-title">
                  <span className="kp-section-num">2</span> Каталог услуг и базовые цены (autotint.autos)
                </h3>
                <span className="kp-section-note">Цены указаны в BYN с материалами</span>
              </div>

              <table>
                <thead>
                  <tr>
                    <th style={{ width: '24%' }}>Услуга</th>
                    <th>Описание и назначение</th>
                    <th style={{ width: '17%', textAlign: 'right' }}>Стоимость</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="kp-group-row">
                    <td colSpan={3}>Тонировка и защита стёкол</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Атермальная плёнка</td>
                    <td className="kp-service-desc">Отражает до 99% УФ и ИК-излучения. Снижает нагрев салона в жару без затемнения обзора.</td>
                    <td className="kp-price-cell">от 250 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Классическая тонировка</td>
                    <td className="kp-service-desc">Плёнки премиальных брендов с гарантией цвета. Уровень затемнения на выбор и по ГОСТ.</td>
                    <td className="kp-price-cell">от 250 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Съёмная тонировка</td>
                    <td className="kp-service-desc">Тонировка на жёсткой основе для передних стёкол. Легко снимается перед техосмотром и ставится обратно.</td>
                    <td className="kp-price-cell">от 90 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Бронирование стёкол</td>
                    <td className="kp-service-desc">Защитная плёнка от сколов, трещин и попыток взлома. Сохраняет стекло целым при ударе.</td>
                    <td className="kp-price-cell">от 180 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Антидождь</td>
                    <td className="kp-service-desc">Гидрофобное покрытие стёкол — вода быстро скатывается, улучшается обзор и безопасность в дождь.</td>
                    <td className="kp-price-cell">150 BYN</td>
                  </tr>

                  <tr className="kp-group-row">
                    <td colSpan={3}>Защита кузова, оклейка и оптика</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Оклейка кузова</td>
                    <td className="kp-service-desc">Полная или частичная оклейка виниловой и защитной плёнкой. Смена цвета и защита ЛКП.</td>
                    <td className="kp-price-cell">от 400 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Антигравийная плёнка</td>
                    <td className="kp-service-desc">Защита ЛКП от сколов, пескоструя и дорожных повреждений. Цена зависит от площади оклейки.</td>
                    <td className="kp-price-cell">индивидуально</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Цветная плёнка</td>
                    <td className="kp-service-desc">Изменение внешнего вида авто без окрашивания — полностью или частично (в т.ч. под фирменный стиль).</td>
                    <td className="kp-price-cell">индивидуально</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Тонировка фар</td>
                    <td className="kp-service-desc">Аккуратное затемнение оптики с сохранением яркости света и соответствия требованиям.</td>
                    <td className="kp-price-cell">от 60 BYN</td>
                  </tr>

                  <tr className="kp-group-row">
                    <td colSpan={3}>Детейлинг, восстановление и уход</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Полировка кузова</td>
                    <td className="kp-service-desc">Восстановление блеска ЛКП: удаление потёртостей, паутинки и следов неправильной мойки.</td>
                    <td className="kp-price-cell">от 350 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Коррекция ЛКП</td>
                    <td className="kp-service-desc">Устранение дефектов поверхности и подготовка кузова перед нанесением защитных составов.</td>
                    <td className="kp-price-cell">индивидуально</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Защитное покрытие</td>
                    <td className="kp-service-desc">
                      Подбор защиты кузова под желаемый срок службы и бюджет:
                      <div className="kp-sub-options">
                        Воск — <strong>100 BYN</strong> · Жидкое стекло — <strong>250 BYN</strong> · Керамика — <strong>450 BYN</strong>
                      </div>
                    </td>
                    <td className="kp-price-cell">от 100 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Полировка фар</td>
                    <td className="kp-service-desc">Реставрация поверхности фар — возвращаем оптике прозрачность и штатную яркость света.</td>
                    <td className="kp-price-cell">от 50 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Химчистка салона</td>
                    <td className="kp-service-desc">Глубокая очистка интерьера: текстиль, кожа, пластик, потолок. Актуально для регулярного ухода и предпродажной подготовки.</td>
                    <td className="kp-price-cell">от 200 BYN</td>
                  </tr>
                  <tr>
                    <td className="kp-service-name">Удаление вмятин</td>
                    <td className="kp-service-desc">Беспокрасочное удаление вмятин без шпатлёвки и перекраски. Стоимость — после осмотра авто.</td>
                    <td className="kp-price-cell">индивидуально</td>
                  </tr>
                </tbody>
              </table>
            </section>

            {/* SECTION 3: CUSTOM FLEET CALCULATION (toggleable; kept mounted to preserve edits) */}
            <section className={cn('kp-section kp-avoid-break', !showEstimate && 'kp-hidden')}>
              <div className="kp-section-header">
                <h3 className="kp-section-title">
                  <span className="kp-section-num">3</span> Индивидуальный расчёт для вашего автопарка
                </h3>
                <span className="kp-section-note">Редактируемая таблица расчёта</span>
              </div>

              <table className="kp-estimate-table">
                <thead>
                  <tr>
                    <th style={{ width: '4%' }} className="kp-center">№</th>
                    <th style={{ width: '26%' }}>Автомобиль / класс ТС</th>
                    <th style={{ width: '30%' }}>Услуга</th>
                    <th style={{ width: '9%' }} className="kp-center">Кол-во</th>
                    <th style={{ width: '12%' }} className="kp-num">Цена, BYN</th>
                    <th style={{ width: '8%' }} className="kp-center">Скидка %</th>
                    <th style={{ width: '11%' }} className="kp-num">Сумма, BYN</th>
                    <th style={{ width: '28px' }} className="kp-center kp-no-print" />
                  </tr>
                </thead>
                <tbody>
                  {calculatedRows.map(({ row, rowTotalText }, index) => (
                    <tr key={row.id}>
                      <td className="kp-center">{index + 1}</td>
                      <EditableText as="td" initialValue={row.car} />
                      <EditableText as="td" initialValue={row.service} />
                      <EditableText
                        as="td"
                        className="kp-center"
                        initialValue={row.qty}
                        onChange={(val) => updateRowField(row.id, 'qty', val)}
                      />
                      <EditableText
                        as="td"
                        className="kp-num"
                        initialValue={row.price}
                        onChange={(val) => updateRowField(row.id, 'price', val)}
                      />
                      <EditableText
                        as="td"
                        className="kp-center"
                        initialValue={row.disc}
                        onChange={(val) => updateRowField(row.id, 'disc', val)}
                      />
                      <td className="kp-num">{rowTotalText}</td>
                      <td className="kp-center kp-no-print">
                        <button
                          type="button"
                          className="kp-btn-remove"
                          title="Удалить строку"
                          disabled={rows.length <= 1}
                          onClick={() => removeRow(row.id)}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="kp-estimate-total">
                    <td colSpan={3}>ИТОГО по коммерческому предложению</td>
                    <td className="kp-center">{totalQty}</td>
                    <td />
                    <td />
                    <td className="kp-num kp-total-sum">{formatMoney(totalSum)} BYN</td>
                    <td className="kp-no-print" />
                  </tr>
                </tfoot>
              </table>

              <div className="kp-row-actions kp-no-print">
                <button type="button" className="kp-btn-small" onClick={addEstimateRow}>
                  + Добавить позицию в расчёт
                </button>
                <span className="kp-section-note">
                  Сумма пересчитывается автоматически (или введите свой текст, например «по осмотру»).
                </span>
              </div>

              <div className="kp-tiers-grid">
                <div className="kp-tier-card">
                  <div className="kp-tier-head">Пакет «Малый автопарк» (3–5 авто)</div>
                  <EditableText
                    as="div"
                    className="kp-tier-val"
                    initialValue="[Скидка 5% / индивидуальный расчёт]"
                  />
                </div>
                <div className="kp-tier-card">
                  <div className="kp-tier-head">Пакет «Корпоративный» (6–10 авто)</div>
                  <EditableText
                    as="div"
                    className="kp-tier-val"
                    initialValue="[Скидка 10% + приоритетная запись]"
                  />
                </div>
                <div className="kp-tier-card">
                  <div className="kp-tier-head">Пакет «Крупный парк» (от 10 авто)</div>
                  <EditableText
                    as="div"
                    className="kp-tier-val"
                    initialValue="[Спецтариф и выездной осмотр]"
                  />
                </div>
              </div>
            </section>

            {/* SECTION 4 (or 3): WORKFLOW */}
            <section className="kp-section kp-avoid-break">
              <div className="kp-section-header">
                <h3 className="kp-section-title">
                  <span className="kp-section-num">{workflowNum}</span> Порядок выполнения работ
                </h3>
                <span className="kp-section-note">Прозрачный процесс от заявки до закрытия документов</span>
              </div>

              <div className="kp-steps-grid">
                <div className="kp-step-card">
                  <div className="kp-step-num">01</div>
                  <div className="kp-step-title">Консультация и смета</div>
                  <div className="kp-step-desc">Согласуем список ТС, подбираем плёнки по ГОСТ и задачам, фиксируем график заезда.</div>
                </div>
                <div className="kp-step-card">
                  <div className="kp-step-num">02</div>
                  <div className="kp-step-title">Подготовка авто</div>
                  <div className="kp-step-desc">Моем и обезжириваем поверхности, при необходимости снимаем уплотнители.</div>
                </div>
                <div className="kp-step-card">
                  <div className="kp-step-num">03</div>
                  <div className="kp-step-title">Выполнение работ</div>
                  <div className="kp-step-desc">Аккуратно выкраиваем и наносим материалы в чистом отапливаемом боксе.</div>
                </div>
                <div className="kp-step-card">
                  <div className="kp-step-num">04</div>
                  <div className="kp-step-title">Приёмка и документы</div>
                  <div className="kp-step-desc">Проверяем результат вместе с представителем заказчика, выдаём гарантию и акт.</div>
                </div>
              </div>
            </section>

            {/* SECTION 5 (or 4): TERMS & REQUISITES */}
            <section className="kp-section kp-avoid-break">
              <div className="kp-section-header">
                <h3 className="kp-section-title">
                  <span className="kp-section-num">{termsNum}</span> Условия сотрудничества и реквизиты
                </h3>
              </div>

              <div className="kp-two-col">
                <div className="kp-info-box">
                  <h4>Условия оплаты и выполнения</h4>
                  <ul className="kp-kv-list">
                    <li>
                      <strong>Форма расчёта:</strong>{' '}
                      <EditableText initialValue="[безналичный расчёт по счёту / оплата картой]" />
                    </li>
                    <li>
                      <strong>Порядок оплаты:</strong>{' '}
                      <EditableText initialValue="[100% предоплата / 50% аванс + 50% по акту]" />
                    </li>
                    <li>
                      <strong>Срок выполнения:</strong>{' '}
                      <EditableText initialValue="[от 1,5 часов на 1 авто; партия по графику]" />
                    </li>
                    <li>
                      <strong>Гарантийные обязательства:</strong> от 1 года (гарантийный талон на каждый автомобиль).
                    </li>
                    <li>
                      <strong>Запись и вопросы:</strong> {company.phone} (Telegram, Viber, WhatsApp)
                    </li>
                  </ul>
                </div>

                <div className="kp-info-box">
                  <h4>Реквизиты Исполнителя</h4>
                  <ul className="kp-kv-list">
                    <li>
                      <strong>Наименование:</strong>{' '}
                      <EditableText initialValue="[ИП Фамилия И.О. / ООО «...»]" />
                    </li>
                    <li>
                      <strong>УНП:</strong> <EditableText initialValue="[XXXXXXXXX]" /> ·{' '}
                      <strong>Налог:</strong> <EditableText initialValue="[Без НДС]" />
                    </li>
                    <li>
                      <strong>Юр. адрес:</strong> <EditableText initialValue="[г. Гомель, ...]" />
                    </li>
                    <li>
                      <strong>Адрес студии:</strong> {company.fullAddress}
                    </li>
                    <li>
                      <strong>IBAN:</strong>{' '}
                      <EditableText initialValue="[BYXX XXXX XXXX XXXX XXXX XXXX XXXX]" />
                    </li>
                    <li>
                      <strong>Банк / БИК:</strong>{' '}
                      <EditableText initialValue="[Наименование банка, БИК XXXXXXXX]" />
                    </li>
                  </ul>
                </div>
              </div>

              <div className="kp-sign-block">
                <div>
                  С уважением, <EditableText initialValue="[Руководитель студии AutoTint.Autos]" />
                  <span className="kp-sign-line" />
                  / <EditableText initialValue="[И.О. Фамилия]" /> /
                </div>
                <div style={{ color: 'var(--kp-muted-foreground)', fontSize: '11px' }}>
                  М.П. (при наличии) · https://autotint.autos
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}
