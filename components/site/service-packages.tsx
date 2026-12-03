'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { DEFAULT_PRICE_PACKAGES } from '@/lib/price-packages'
import { Reveal, Stagger, StaggerItem } from './reveal'
import { useBooking } from './booking-context'

export function ServicePackages() {
  const { openBooking } = useBooking()

  return (
    <section id="packages" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Пакеты услуг
          </p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Комплексная оклейка плёнкой
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Готовые пакеты защиты кузова от сколов, царапин и пескоструя — от базовых зон риска до полной оклейки автомобиля.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <div className="relative flex w-full max-w-md items-center justify-center sm:max-w-lg">
            <div className="pointer-events-none absolute inset-x-10 bottom-2 h-14 rounded-full bg-primary/20 blur-2xl" />
            <img
              src="/images/price-car.png"
              alt="Оклейка автомобиля защитной плёнкой"
              className="relative z-10 h-auto w-full max-w-[340px] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)] sm:max-w-[420px]"
            />
          </div>
        </Reveal>

        <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {DEFAULT_PRICE_PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold tracking-wide text-primary sm:text-xl">
                    {pkg.title}
                  </h3>
                  <img
                    src="/images/price-car.png"
                    alt={pkg.title}
                    className="h-9 w-auto shrink-0 object-contain opacity-90 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <p className="flex-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {pkg.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-4">
                  <div className="flex items-baseline gap-1 whitespace-nowrap">
                    {pkg.prefix && (
                      <span className="text-xs font-medium text-muted-foreground">
                        {pkg.prefix}
                      </span>
                    )}
                    <span className="font-display text-xl font-bold tabular-nums text-foreground">
                      {pkg.price}
                    </span>
                    {pkg.currency && (
                      <span className="text-xs font-semibold text-muted-foreground">
                        {pkg.currency}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={openBooking}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-foreground sm:text-sm"
                    aria-label={`Записаться на пакет ${pkg.title}`}
                  >
                    Записаться
                    <ArrowUpRight className="size-4" />
                  </button>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
