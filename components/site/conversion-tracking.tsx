'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

function getGoal(href: string): string | null {
  if (href.startsWith('tel:')) return 'click_phone'
  if (href.includes('t.me/')) return 'click_telegram'
  if (href.includes('wa.me/') || href.startsWith('whatsapp:')) return 'click_whatsapp'
  if (href.startsWith('viber:')) return 'click_viber'
  return null
}

/**
 * Ловит клики по контактам по всему сайту (телефон, Telegram, WhatsApp, Viber)
 * и отправляет их в GA4 и Метрику как события-конверсии.
 */
export function ConversionTracking() {
  useEffect(() => {
    if (window.location.pathname.startsWith('/admin')) return

    const handler = (event: MouseEvent) => {
      const target = event.target as Element | null
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute('href') || ''
      const goal = getGoal(href)
      if (!goal) return

      trackEvent(goal, { href })
    }

    document.addEventListener('click', handler, true)
    return () => document.removeEventListener('click', handler, true)
  }, [])

  return null
}
