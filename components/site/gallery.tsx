'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Reveal } from './reveal'

const images = [
  {
    src: '/images/gallery-1.png',
    alt: 'Нанесение тонировочной плёнки на боковое стекло автомобиля',
    span: 'sm:col-span-2 sm:row-span-2',
  },
  {
    src: '/images/gallery-2.png',
    alt: 'Тонировка лобового стекла атермальной плёнкой',
    span: '',
  },
  {
    src: '/images/gallery-3.png',
    alt: 'Внедорожник с затонированными стёклами на закате',
    span: '',
  },
  {
    src: '/images/gallery-4.png',
    alt: 'Тонировка заднего стекла автомобиля в боксе',
    span: '',
  },
  {
    src: '/images/gallery-5.png',
    alt: 'Защита кузова и тонировка стёкол автомобиля',
    span: '',
  },
  {
    src: '/images/gallery-6.png',
    alt: 'Формовка тонировочной плёнки на лобовом стекле',
    span: '',
  },
  {
    src: '/images/gallery-7.png',
    alt: 'Тонировка задней полусферы автомобиля',
    span: '',
  },
  {
    src: '/images/gallery-8.png',
    alt: 'Тонировка задней полусферы седана',
    span: 'sm:col-span-2',
  },
]

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  useEffect(() => {
    if (selectedIndex === null) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null)
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % images.length))
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length))
      }
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex])

  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null

  return (
    <section id="gallery" className="relative border-t border-border bg-card/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Наши работы
          </p>
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Результат говорит сам за себя
          </h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[220px] gap-4 sm:grid-cols-3">
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setSelectedIndex(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              aria-label={`Открыть фото: ${img.alt}`}
              className={`group relative cursor-zoom-in overflow-hidden rounded-2xl border border-border text-left ${img.span}`}
            >
              <img
                src={img.src || '/placeholder.svg'}
                alt={img.alt}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.alt}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Закрыть"
              className="fixed right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-white/15 sm:right-6 sm:top-6"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
              }}
              aria-label="Предыдущее фото"
              className="fixed left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-white/15 sm:left-6"
            >
              <ChevronLeft className="size-6" />
            </button>

            <motion.img
              key={selectedImage.src}
              src={selectedImage.src}
              alt={selectedImage.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex((selectedIndex + 1) % images.length)
              }}
              aria-label="Следующее фото"
              className="fixed right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-white/15 sm:right-6"
            >
              <ChevronRight className="size-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
