'use client'

import { usePathname } from 'next/navigation'

export function ChatWidget() {
  const pathname = usePathname()

  if (pathname?.startsWith('/admin')) {
    return null
  }

  return (
    <script
      src="https://grillme.space/widget/chatbot-widget.js"
      data-chatbot-id="29b3e0b8-59f9-420a-a0ad-d24bebb4abf5"
      data-api-url="https://grillme.space"
      data-title="AutoTINT"
      data-primary-color="#f0943b"
    />
  )
}
