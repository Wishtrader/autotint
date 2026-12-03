'use client'

import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal, Stagger, StaggerItem } from './reveal'
import { useBooking } from './booking-context'

const ADVANTAGES = [
  'Внешний вид вашего нового автомобиля не изменится. После обработки не остается никаких следов и пятен',
  'Высокотехнологичный состав предотвращает появление коррозии, останавливает существующую',
  'Антикоррозийную обработку можно проводить в любую погоду',
  'Обработка по времени занимает до 3-х часов',
  'Перед нанесением состава не требуется подготовка поверхности',
  'Применяемый при антикоррозийной обработке состав является смазкой и диэлектриком',
  'Состав не имеет цвета и запаха',
]

interface TreatmentStep {
  title: string
  description: string
}

const PRIMARY_STEPS: TreatmentStep[] = [
  {
    title: 'Предварительная мойка',
    description:
      'Предварительная мойка осуществляется при помощи специального состава и включает мойку днища, подвески и колёсных арок при помощи аппарата высокого давления.',
  },
  {
    title: 'Обработка днища',
    description:
      'Включает обработку скрытых полостей несущей конструкции и порогов, обработку гидравлических и пневматических магистралей, приводных тросиков, электрических датчиков и разъёмов, расположенных на днище автомобиля.',
  },
  {
    title: 'Обработка подкапотного пространства',
    description:
      'Включает обработку скрытых полостей, несущих конструкций, обработку гидравлических и пневматических магистралей, приводных тросиков, электрических датчиков и разъемов, стаканов стоек амортизаторов, передней панели решетки радиатора, усилителей, клемм АКБ, а также петель открывания капота. Обращаем внимание, что двигатель и радиатор не обрабатываются.',
  },
  {
    title: 'Обработка подвески',
    description:
      'Включает обработку скрытых полостей рычагов, балок подвески. Также обрабатываются электрические датчики и разъемы, расположенные на элементах подвески.',
  },
  {
    title: 'Обработка скрытых полостей',
    description:
      'Обрабатываются внутренние элементы дверей — стеклоподъёмники, замки, ручки дверей и электрические датчики и разъемы. Осуществляется через технологические отверстия, предусмотренные заводом-изготовителем.',
  },
  {
    title: 'Обработка колёсных арок',
    description:
      'Включает обработку всех элементов, находящихся в колёсной арке (амортизаторы, пружины, гидравлические магистрали, топливные трубопроводы).',
  },
  {
    title: 'Финишная мойка автомобиля',
    description: 'Мойка кузова снаружи специальным составом.',
  },
]

const REPEAT_STEPS: TreatmentStep[] = PRIMARY_STEPS.filter(
  (step) => step.title !== 'Обработка скрытых полостей',
)

interface FaqItem {
  question: string
  paragraphs: string[]
  bullets?: string[]
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Какие средства для обработки Вы используете?',
    paragraphs: [
      'Используется современный высокотехнологичный состав KROWN T40. KROWN T40 — это прозрачное средство без запаха, экологически чистое и безопасное для окружающей среды.',
    ],
  },
  {
    question: 'Почему обработка занимает всего 2 часа?',
    paragraphs: [],
    bullets: [
      'Химическая формула и технология нанесения состава KROWN T40 исключает необходимость пескоструйной обработки, частичной разборки и сушки авто перед обработкой.',
      'Состав KROWN T40 можно наносить по влажной поверхности, что позволяет сэкономить время на многочасовой сушке. При контакте с металлом средство вытесняет влагу из трещин и швов, образовывает водонепроницаемый активный слой на поверхности. А это значит, что KROWN T40 можно наносить в любую погоду, в дождь и снег без предварительной многочасовой сушки автомобиля.',
      'Состав KROWN T40 невероятно текучий и способен «заползать» во все зафланцовки, поры и любые другие труднодоступные места практически без разбора автомобиля. При этом KROWN T40 наносится строго по технологии: разогревается перед нанесением до 50 градусов, наносится под давлением порядка 60 атм специализированными пистолетами с насадками разной длины и формы.',
      'В отличие от мастично-битумных антикоров, которые запечатывают уже зачищенную от коррозии поверхность металла, но не борются с коррозией, химический состав KROWN пропитывает ржавчину (если таковая имеется) и вступает в химическую реакцию непосредственно с металлом, вытесняя из него влагу. Поэтому перед обработкой KROWN не нужно удалять пескоструем уже существующую коррозию.',
    ],
  },
  {
    question: 'Чем KROWN лучше других антикоров?',
    paragraphs: [
      'KROWN не просто механически защищает от влаги, но и вытесняет влагу из металла. В отличие от антикоррозийных покрытий — средств на основе воска или битума, — KROWN не трескается и не отслаивается. Другие средства не обладают текучестью и не попадают так глубоко в структуру металла, как KROWN. Очаги коррозии не просто запечатываются, как в случае с обычными средствами, а уменьшаются.',
    ],
  },
  {
    question: 'Зачем проходить антикоррозийную обработку каждый год?',
    paragraphs: [
      'Регулярная ежегодная обработка увеличивает количество ингибиторов в защитном слое, помогая эффективнее противодействовать коррозии. Учитывая суровые климатические условия нашего региона и агрессивные реагенты, которыми обрабатывают дороги, только ежегодная обработка гарантирует надежную защиту вашего автомобиля.',
      'Автомобиль, ежегодно защищаемый антикоррозионным составом, можно продать дороже, потому что он будет в прекрасном состоянии, выглядеть привлекательнее в глазах покупателя и не даст поводов для торга.',
    ],
  },
  {
    question: 'Снимаете ли подкрылки с колесных арок перед обработкой?',
    paragraphs: [
      'Снимаем всё, что мешает качественной обработке, но в снятии подкрылок, как правило, нет необходимости, так как состав наносится под давлением разными по длине и диаметру насадками. Лишь в индивидуальном порядке, если подкрылки действительно мешают качественной обработке, мастером может быть принято решение об их частичном либо полном демонтаже.',
    ],
  },
]

export function Anticor() {
  const { openBooking } = useBooking()
  const [treatmentTab, setTreatmentTab] = useState<'primary' | 'repeat'>('primary')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const steps = treatmentTab === 'primary' ? PRIMARY_STEPS : REPEAT_STEPS

  return (
    <section id="anticor" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Антикоррозийная обработка
          </p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Антикоррозийная обработка кузова
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Антикоррозийная обработка позволяет сохранить красивый эстетический вид вашего автомобиля на долгие годы.
            После антикоррозийной обработки автомобиль не подвержен коррозии и ему не страшны дорожные реагенты.
            В нижней части автомобиля меньше налипает грязь и намерзает снег. Увеличивается срок эксплуатации агрегатов и всего автомобиля в целом.
          </p>
        </Reveal>

        {/* Advantages */}
        <div className="mt-14">
          <Reveal>
            <h3 className="font-display text-xl font-bold sm:text-2xl">
              Преимущества применяемой технологии
            </h3>
          </Reveal>
          <Stagger className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((item) => (
              <StaggerItem key={item}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-5">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-foreground/90">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* What's included */}
        <div className="mt-16">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                Этапы работ
              </p>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Что включает в себя антикоррозионная защита
              </h3>
            </div>

            <div className="inline-flex rounded-full border border-border bg-card p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setTreatmentTab('primary')}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                  treatmentTab === 'primary'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Первичная обработка
              </button>
              <button
                type="button"
                onClick={() => setTreatmentTab('repeat')}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                  treatmentTab === 'repeat'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Повторная обработка
              </button>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 font-display text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <h4 className="font-display text-base font-bold sm:text-lg">
                    {step.title}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">Вопрос — ответ</h3>
          </Reveal>

          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="font-display text-base font-semibold sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'size-5 shrink-0 text-primary transition-transform duration-200',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-border px-5 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground space-y-3">
                      {faq.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                      {faq.bullets && (
                        <ul className="list-disc space-y-2 pl-5">
                          {faq.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Price Callout */}
        <Reveal className="mt-14">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-7 text-center sm:flex-row sm:p-10 sm:text-left">
            <div className="flex items-center gap-4">
              <div className="hidden size-14 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary sm:grid">
                <ShieldCheck className="size-7" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Антикоррозийная обработка KROWN T40
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Стоимость услуги{' '}
                  <span className="text-primary">от 600 BYN</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openBooking}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 sm:text-base"
            >
              Записаться
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
