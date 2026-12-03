'use client'

import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'
import { useBooking } from './booking-context'

const ADVANTAGES = [
  'Внешний вид вашего нового автомобиля не изменится. После обработки не остается никаких следов и пятен',
  'Высокотехнологичный состав предотвращает появление коррозии, останавливает существующую',
  'Антикоррозийную обработку можно проводить в любую погоду',
  'Обработка по времени занимает до 3-х часов',
  'Перед нанесением состава не требуется подготовка поверхности',
  'Применяемый при антикоррозийной обработке состав является смазкой и диэлектриком',
]

interface TreatmentStep {
  title: string
  description: string
}

const TREATMENT_STEPS: TreatmentStep[] = [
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
      'Включает обработку скрытых полостей, стаканов стоек, усилителей, петель капота, клемм АКБ, электрических датчиков и магистралей. Двигатель и радиатор не обрабатываются.',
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
    title: 'Обработка колёсных арок и финишная мойка',
    description:
      'Включает обработку всех элементов, находящихся в колёсной арке (амортизаторы, пружины, гидравлические магистрали, топливные трубопроводы), а также финишную мойку кузова снаружи специальным составом.',
  },
]

export function Anticor() {
  const { openBooking } = useBooking()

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

        {/* Banner Image */}
        <Reveal className="mt-10 sm:mt-12">
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            <img
              src="/images/anticor.jpg"
              alt="Антикоррозийная обработка кузова и днища автомобиля"
              className="h-56 w-full object-cover sm:h-80 lg:h-[420px]"
            />
          </div>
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
                <div className="flex h-full items-start gap-3.5 rounded-2xl border border-border bg-card p-6">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary sm:size-6" />
                  <p className="text-base font-medium leading-relaxed text-foreground/95 sm:text-lg">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* What's included */}
        <div className="mt-16">
          <Reveal>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Этапы работ
            </p>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Что включает в себя антикоррозионная защита
            </h3>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TREATMENT_STEPS.map((step, index) => (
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
