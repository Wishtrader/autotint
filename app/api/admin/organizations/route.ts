import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function isMissingTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false
  return (
    error.code === '42P01' ||
    error.code === 'PGRST205' ||
    (error.message?.includes('parsed_organizations') ?? false)
  )
}

async function requireAdminUser() {
  const authClient = await createClient()
  const {
    data: { user },
    error,
  } = await authClient.auth.getUser()

  if (error || !user) return null
  return user
}

export async function GET() {
  try {
    const user = await requireAdminUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('parsed_organizations')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1000)

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({ organizations: [], dbReady: false })
      }
      console.error('[ORGS] Fetch error:', error)
      return NextResponse.json(
        { error: 'Не удалось загрузить организации' },
        { status: 500 }
      )
    }

    return NextResponse.json({ organizations: data || [], dbReady: true })
  } catch (e) {
    console.error('[ORGS] Unexpected GET error:', e)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAdminUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const items = Array.isArray(body?.items) ? body.items : []
    if (items.length === 0) {
      return NextResponse.json({ organizations: [], dbReady: true })
    }

    const rows = items
      .filter((item: Record<string, unknown>) => typeof item?.name === 'string' && item.name.trim())
      .map((item: Record<string, unknown>) => ({
        name: String(item.name).trim(),
        email: typeof item.email === 'string' && item.email.trim() ? item.email.trim().toLowerCase() : null,
        emails: Array.isArray(item.emails)
          ? item.emails.filter((e): e is string => typeof e === 'string' && e.length > 0)
          : [],
        representative_name:
          typeof item.representative_name === 'string' && item.representative_name.trim()
            ? item.representative_name.trim()
            : null,
        representative_surname:
          typeof item.representative_surname === 'string' && item.representative_surname.trim()
            ? item.representative_surname.trim()
            : null,
        phone: typeof item.phone === 'string' && item.phone.trim() ? item.phone.trim() : null,
        website: typeof item.website === 'string' && item.website.trim() ? item.website.trim() : null,
        address: typeof item.address === 'string' && item.address.trim() ? item.address.trim() : null,
        city: typeof item.city === 'string' && item.city.trim() ? item.city.trim() : null,
        region: typeof item.region === 'string' && item.region.trim() ? item.region.trim() : null,
        category: typeof item.category === 'string' && item.category.trim() ? item.category.trim() : null,
        source_url: typeof item.source_url === 'string' ? item.source_url.trim() : null,
        selected_for_kp:
          typeof item.selected_for_kp === 'boolean'
            ? item.selected_for_kp
            : Boolean(item.email),
        updated_at: new Date().toISOString(),
      }))

    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('parsed_organizations')
      .upsert(rows, { onConflict: 'source_url' })
      .select()

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({ organizations: [], dbReady: false })
      }
      console.error('[ORGS] Upsert error:', error)
      return NextResponse.json(
        { error: 'Не удалось сохранить организации' },
        { status: 500 }
      )
    }

    return NextResponse.json({ organizations: data || [], dbReady: true })
  } catch (e) {
    console.error('[ORGS] Unexpected POST error:', e)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await requireAdminUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const id = body?.id
    const ids: number[] | null = Array.isArray(body?.ids)
      ? body.ids.filter((v: unknown): v is number => typeof v === 'number')
      : null

    const update: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    }

    if (body.email !== undefined) {
      update.email = typeof body.email === 'string' && body.email.trim() ? body.email.trim().toLowerCase() : null
    }
    if (body.representative_name !== undefined) {
      update.representative_name =
        typeof body.representative_name === 'string' && body.representative_name.trim()
          ? body.representative_name.trim()
          : null
    }
    if (body.representative_surname !== undefined) {
      update.representative_surname =
        typeof body.representative_surname === 'string' && body.representative_surname.trim()
          ? body.representative_surname.trim()
          : null
    }
    if (typeof body.selected_for_kp === 'boolean') {
      update.selected_for_kp = body.selected_for_kp
    }

    const supabase = createAdminClient()
    let query = supabase.from('parsed_organizations').update(update)

    if (typeof id === 'number') {
      query = query.eq('id', id)
    } else if (ids && ids.length > 0) {
      query = query.in('id', ids)
    } else {
      return NextResponse.json({ error: 'Missing id or ids' }, { status: 400 })
    }

    const { data, error } = await query.select()
    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({ dbReady: false })
      }
      console.error('[ORGS] PATCH error:', error)
      return NextResponse.json({ error: 'Update failed' }, { status: 500 })
    }

    return NextResponse.json({ organizations: data || [], dbReady: true })
  } catch (e) {
    console.error('[ORGS] Unexpected PATCH error:', e)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const user = await requireAdminUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json().catch(() => null)
    const id = typeof body?.id === 'number' ? body.id : null
    const ids: number[] | null = Array.isArray(body?.ids)
      ? body.ids.filter((v: unknown): v is number => typeof v === 'number')
      : null
    const clearAll = body?.scope === 'all'

    const supabase = createAdminClient()
    let query = supabase.from('parsed_organizations').delete()

    if (id !== null) {
      query = query.eq('id', id)
    } else if (ids && ids.length > 0) {
      query = query.in('id', ids)
    } else if (clearAll) {
      query = query.gte('id', 0)
    } else {
      return NextResponse.json({ error: 'Missing delete target' }, { status: 400 })
    }

    const { error } = await query
    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json({ dbReady: false })
      }
      console.error('[ORGS] DELETE error:', error)
      return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
    }

    return NextResponse.json({ success: true, dbReady: true })
  } catch (e) {
    console.error('[ORGS] Unexpected DELETE error:', e)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
