type EventParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    ym?: (...args: unknown[]) => void
  }
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const YM_ID = Number(process.env.NEXT_PUBLIC_YM_ID)

/**
 * Отправляет событие в GA4 (gtag) и Яндекс.Метрику (reachGoal).
 * Безопасно вызывать на сервере — там ничего не делает.
 * В Метрике цель с таким же именем должна быть создана в кабинете.
 */
export function trackEvent(name: string, params?: EventParams) {
  if (typeof window === 'undefined') return

  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }

  if (Number.isFinite(YM_ID) && YM_ID > 0 && typeof window.ym === 'function') {
    window.ym(YM_ID, 'reachGoal', name, params)
  }
}
