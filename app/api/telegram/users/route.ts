import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const authClient = await createClient()
    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createAdminClient()

    const { data: users, error } = await supabase
      .from('telegram_users')
      .select('id, telegram_id, first_name, last_name, username, phone, started_at, last_active_at')
      .order('started_at', { ascending: false })

    if (error) {
      console.error('[TG USERS] Fetch error:', error)
      return NextResponse.json(
        { error: 'Не удалось загрузить список подписчиков' },
        { status: 500 }
      )
    }

    // Count bookings linked to each Telegram subscriber (best-effort)
    const bookingCounts = new Map<number, number>()
    const { data: bookingRows } = await supabase
      .from('bookings')
      .select('telegram_user_id')
      .not('telegram_user_id', 'is', null)

    if (bookingRows) {
      for (const row of bookingRows) {
        if (typeof row.telegram_user_id === 'number') {
          bookingCounts.set(
            row.telegram_user_id,
            (bookingCounts.get(row.telegram_user_id) ?? 0) + 1
          )
        }
      }
    }

    const enriched = (users || []).map((u) => ({
      ...u,
      bookings_count: bookingCounts.get(u.telegram_id) ?? 0,
    }))

    return NextResponse.json({ users: enriched })
  } catch (e) {
    console.error('[TG USERS] Unexpected error:', e)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
