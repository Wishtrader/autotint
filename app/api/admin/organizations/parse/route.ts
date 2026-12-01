import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { parseBelarusOrganizations } from '@/lib/org-parser'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: NextRequest) {
  const authClient = await createClient()
  const {
    data: { user },
    error: authError,
  } = await authClient.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => ({}))
  const locationId = typeof body?.locationId === 'string' ? body.locationId : undefined
  const locationQuery = typeof body?.locationQuery === 'string' ? body.locationQuery : ''
  const keyword = typeof body?.keyword === 'string' ? body.keyword : ''
  const limit = typeof body?.limit === 'number' ? body.limit : 30
  const onlyWithEmail = Boolean(body?.onlyWithEmail)
  const enrichFromWebsite = body?.enrichFromWebsite !== false

  if (!locationId && !locationQuery.trim()) {
    return NextResponse.json(
      { error: 'Укажите город, район или область Беларуси' },
      { status: 400 }
    )
  }

  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      const send = (payload: unknown) => {
        try {
          controller.enqueue(encoder.encode(JSON.stringify(payload) + '\n'))
        } catch {
          // stream closed by client
        }
      }

      try {
        await parseBelarusOrganizations({
          locationId,
          locationQuery,
          keyword,
          limit,
          onlyWithEmail,
          enrichFromWebsite,
          signal: request.signal,
          onEvent: (event) => {
            send(event)
          },
        })
      } catch (err) {
        if (!request.signal.aborted) {
          send({
            type: 'error',
            message:
              err instanceof Error
                ? err.message
                : 'Ошибка во время парсинга организаций',
          })
        }
      } finally {
        try {
          controller.close()
        } catch {
          // already closed
        }
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  })
}
