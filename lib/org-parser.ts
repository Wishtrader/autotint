import {
  BELARUS_LOCATIONS,
  type BelarusLocation,
} from '@/lib/belarus-locations'

export interface ParsedOrganizationInput {
  name: string
  email: string | null
  emails: string[]
  representative_name: string | null
  representative_surname: string | null
  phone: string | null
  website: string | null
  address: string | null
  city: string | null
  region: string | null
  category: string | null
  source_url: string
}

export interface ParseOptions {
  locationId?: string
  locationQuery?: string
  keyword?: string
  limit?: number
  onlyWithEmail?: boolean
  enrichFromWebsite?: boolean
  signal?: AbortSignal
  onEvent?: (event: ParseStreamEvent) => void | Promise<void>
}

export type ParseStreamEvent =
  | { type: 'status'; message: string }
  | { type: 'progress'; scanned: number; found: number; limit: number }
  | { type: 'item'; item: ParsedOrganizationInput }
  | { type: 'done'; totalFound: number; totalScanned: number }
  | { type: 'error'; message: string }

const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'

const BLOCKED_EMAIL_DOMAINS = [
  'belarusinfo.by',
  'idei.by',
  'slick-carousel',
  'example.com',
  'example.org',
  'sentry.io',
  'wixpress.com',
  'w3.org',
  'schema.org',
]

const BLOCKED_EMAIL_EXTENSIONS = [
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.svg',
  '.css',
  '.js',
  '.woff',
  '.woff2',
  '.ttf',
  '.ico',
]

// Common non-person Cyrillic capitalized words that frequently follow role titles in boilerplate text
const NON_NAME_WORDS = new Set([
  'республика',
  'республики',
  'беларусь',
  'беларуси',
  'область',
  'области',
  'район',
  'района',
  'город',
  'города',
  'минск',
  'гомель',
  'брест',
  'витебск',
  'гродно',
  'могилев',
  'филиал',
  'филиала',
  'предприятие',
  'предприятия',
  'организация',
  'организации',
  'компания',
  'компании',
  'общество',
  'общества',
  'директор',
  'директора',
  'руководитель',
  'телефон',
  'приемная',
  'приёмная',
  'отдел',
  'отдела',
  'управление',
  'управления',
  'назначен',
  'назначена',
  'является',
  'контакты',
  'время',
  'режим',
  'работы',
  'график',
  'приема',
  'приёма',
  'граждан',
  'личный',
  'прием',
  'среда',
  'четверг',
  'вторник',
  'понедельник',
  'пятница',
  'суббота',
  'воскресенье',
  'уважаемые',
  'клиенты',
  'партнеры',
  'партнёры',
  'договор',
  'устав',
  'устава',
  'доверенность',
  'лицо',
  'обратиться',
  'связаться',
  'главный',
  'заместитель',
])

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&quot;/gi, '"')
    .replace(/&#34;/g, '"')
    .replace(/&apos;|&#39;|&#039;/gi, "'")
    .replace(/&laquo;/gi, '«')
    .replace(/&raquo;/gi, '»')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code)
      return Number.isFinite(n) ? String.fromCharCode(n) : _
    })
}

function stripTags(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim()
}

function normalizeUrlPath(rawUrl: string): string {
  const parsed = new URL(rawUrl)
  const encodedPath = parsed.pathname
    .split('/')
    .map((seg) => {
      try {
        return encodeURIComponent(decodeURIComponent(seg))
      } catch {
        return encodeURIComponent(seg)
      }
    })
    .join('/')
  parsed.pathname = encodedPath
  return parsed.toString()
}

async function fetchText(
  url: string,
  options: { cookie?: string; timeoutMs?: number; signal?: AbortSignal } = {}
): Promise<string | null> {
  const { cookie, timeoutMs = 7000, signal } = options
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  const onParentAbort = () => controller.abort()
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timer)
      return null
    }
    signal.addEventListener('abort', onParentAbort, { once: true })
  }

  try {
    const safeUrl = normalizeUrlPath(url)
    const res = await fetch(safeUrl, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ru-BY,ru;q=0.9,en;q=0.5',
        ...(cookie ? { Cookie: cookie } : {}),
      },
      redirect: 'follow',
      signal: controller.signal,
    })
    if (!res.ok) return null
    const contentType = res.headers.get('content-type') || ''
    if (
      contentType &&
      !contentType.includes('text/') &&
      !contentType.includes('html') &&
      !contentType.includes('xml')
    ) {
      return null
    }
    return await res.text()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
    if (signal) {
      signal.removeEventListener('abort', onParentAbort)
    }
  }
}

export function extractEmails(text: string): string[] {
  const matches =
    text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,12}/g) || []
  const cleaned = new Set<string>()
  for (const raw of matches) {
    const email = raw.replace(/[.,;:!?)'"]+$/g, '').toLowerCase()
    if (email.length > 100 || email.length < 5) continue
    if (BLOCKED_EMAIL_EXTENSIONS.some((ext) => email.endsWith(ext))) continue
    if (BLOCKED_EMAIL_DOMAINS.some((dom) => email.includes(dom))) continue
    if (/^\d+@/.test(email) && email.endsWith('.jpg')) continue
    cleaned.add(email)
  }
  return Array.from(cleaned)
}

function isValidPersonCandidate(candidate: string): boolean {
  const words = candidate
    .replace(/[.]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim().toLowerCase())
    .filter(Boolean)

  if (words.length < 2 || words.length > 4) return false
  if (words.some((w) => NON_NAME_WORDS.has(w))) return false
  // Ensure at least one word looks like a full surname/name (>= 3 letters)
  if (!words.some((w) => w.length >= 3)) return false
  return true
}

function extractSurnameFromFullName(fullName: string): string | null {
  const cleaned = fullName.trim()
  if (!cleaned) return null
  const parts = cleaned.split(/\s+/)
  if (parts.length === 0) return null
  // Handle both "Иванов Иван Иванович" / "Иванов И.И." and "Иван Иванов"
  if (parts.length >= 2 && /^[А-ЯЁ]\.(?:[А-ЯЁ]\.)?$/.test(parts[1])) {
    return parts[0]
  }
  if (parts.length === 3) {
    // Usually "Фамилия Имя Отчество"
    return parts[0]
  }
  // 2 words: "Фамилия Имя" or "Имя Фамилия" - return first capitalized surname-like token
  // Most official Belarusian docs write "Фамилия Имя"
  return parts[0]
}

export function extractRepresentativeFromOrgName(orgName: string): {
  name: string | null
  surname: string | null
} {
  // Match "ИП Сугак И.Л.", "ИП Иванов Иван Иванович", "Индивидуальный предприниматель Петров П.П."
  const ipMatch = orgName.match(
    /(?:^|\s)(?:ИП|Индивидуальный предприниматель)\s+([А-ЯЁ][а-яё-]+(?:\s+[А-ЯЁ]\.\s*[А-ЯЁ]\.?|\s+[А-ЯЁ][а-яё-]+){1,2})/
  )
  if (ipMatch?.[1] && isValidPersonCandidate(ipMatch[1])) {
    const rep = ipMatch[1].replace(/\s+/g, ' ').trim()
    return { name: rep, surname: extractSurnameFromFullName(rep) }
  }
  return { name: null, surname: null }
}

export function extractRepresentativeFromText(text: string): {
  name: string | null
  surname: string | null
} {
  const rolePrefix =
    '(?:Генеральный\\s+директор|Исполнительный\\s+директор|Коммерческий\\s+директор|Директор(?:ом|а)?(?:\\s+филиала|\\s+предприятия|\\s+компании|\\s+ООО|\\s+ОАО|\\s+ЧУП|\\s+УП)?|Руководитель(?:\\s+организации|\\s+предприятия)?|Управляющий|Председатель|Начальник|Контактное\\s+лицо)'

  const fioPattern =
    '([А-ЯЁ][а-яё-]{2,25}(?:\\s+[А-ЯЁ][а-яё-]{2,25}){1,2}|[А-ЯЁ][а-яё-]{2,25}\\s+[А-ЯЁ]\\.\\s*[А-ЯЁ]\\.?(?:\\s*)?|[А-ЯЁ]\\.\\s*[А-ЯЁ]\\.\\s*[А-ЯЁ][а-яё-]{2,25})'

  // Pattern 1: Role followed by FIO (e.g., "Директор: Иванов Иван Иванович" or "Директор филиала назначен Янкович Сергей Юрьевич")
  const forwardRegex = new RegExp(
    `${rolePrefix}[^\\n.:;]{0,60}?[:\\s—–-]+(?:назначен(?:а)?\\s+)?${fioPattern}`,
    'g'
  )

  for (const m of text.matchAll(forwardRegex)) {
    const candidate = m[1]?.replace(/\s+/g, ' ').trim()
    if (candidate && isValidPersonCandidate(candidate)) {
      // If initials come first ("С.Ю. Янкович"), surname is last token
      const initialsFirst = candidate.match(/^[А-ЯЁ]\.\s*[А-ЯЁ]\.\s*([А-ЯЁ][а-яё-]+)$/)
      return {
        name: candidate,
        surname: initialsFirst ? initialsFirst[1] : extractSurnameFromFullName(candidate),
      }
    }
  }

  // Pattern 2: FIO followed by Role (e.g., "Янкович Сергей Юрьевич — директор")
  const reverseRegex = new RegExp(
    `${fioPattern}\\s*[—–,-]\\s*${rolePrefix}`,
    'g'
  )
  for (const m of text.matchAll(reverseRegex)) {
    const candidate = m[1]?.replace(/\s+/g, ' ').trim()
    if (candidate && isValidPersonCandidate(candidate)) {
      const initialsFirst = candidate.match(/^[А-ЯЁ]\.\s*[А-ЯЁ]\.\s*([А-ЯЁ][а-яё-]+)$/)
      return {
        name: candidate,
        surname: initialsFirst ? initialsFirst[1] : extractSurnameFromFullName(candidate),
      }
    }
  }

  return { name: null, surname: null }
}

function normalizeLocationLookup(s: string): string {
  return s
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/\bг\.?\s*/g, '')
    .replace(/\bрайон\b/g, 'р-н')
    .replace(/\bобл\.?\b/g, 'область')
    .replace(/\s+/g, ' ')
    .trim()
}

export function resolveBelarusLocation(
  locationId?: string,
  locationQuery?: string
): BelarusLocation | null {
  if (locationId) {
    const byId = BELARUS_LOCATIONS.find((l) => l.id === locationId)
    if (byId) return byId
  }
  if (!locationQuery) return null
  const norm = normalizeLocationLookup(locationQuery)
  if (!norm) return null

  const exact = BELARUS_LOCATIONS.find(
    (l) => normalizeLocationLookup(l.name) === norm
  )
  if (exact) return exact

  // Partial fallback: e.g. "Гомельская" -> "Гомельская область"
  const partial = BELARUS_LOCATIONS.find((l) =>
    normalizeLocationLookup(l.name).includes(norm)
  )
  return partial || null
}

function extractCityFromAddress(address: string | null): string | null {
  if (!address) return null
  // Belarusinfo addresses typically look like "246015 Гомель , Федюнинского, 25" or "247016 Гомельский р-н , Еремино..."
  const m = address.match(/^(?:\d{6}\s+)?([^,]+?)(?:\s*,|$)/)
  if (m?.[1]) {
    const city = m[1].trim()
    if (city.length >= 2 && city.length <= 60) return city
  }
  return null
}

function doesAddressMatchLocation(
  address: string | null,
  orgName: string,
  loc: BelarusLocation | null,
  customQuery: string
): boolean {
  // When a known Belarus location ID is selected, belarusinfo.by filters server-side via ms_cities/ms_regions cookies
  if (loc || !customQuery) return true
  const normAll = normalizeLocationLookup(`${address || ''} ${orgName}`)
  const normQ = normalizeLocationLookup(customQuery).replace(/\s*р-н$/, '')
  return normAll.includes(normQ)
}

async function enrichFromCompanyWebsite(
  website: string,
  signal?: AbortSignal
): Promise<{
  emails: string[]
  representativeName: string | null
  representativeSurname: string | null
}> {
  const result = {
    emails: [] as string[],
    representativeName: null as string | null,
    representativeSurname: null as string | null,
  }

  let baseOrigin = ''
  let baseHost = ''
  try {
    const u = new URL(website.startsWith('http') ? website : `https://${website}`)
    baseOrigin = u.origin
    baseHost = u.hostname.replace(/^www\./i, '').toLowerCase()
  } catch {
    return result
  }

  const homeHtml = await fetchText(website, { timeoutMs: 4000, signal })
  if (!homeHtml) return result

  for (const e of extractEmails(homeHtml)) {
    if (!result.emails.includes(e)) result.emails.push(e)
  }

  const homeText = stripTags(homeHtml)
  const homeRep = extractRepresentativeFromText(homeText)
  if (homeRep.name) {
    result.representativeName = homeRep.name
    result.representativeSurname = homeRep.surname
  }

  // Look for leadership / contact / about links to find director name or extra emails
  if (!result.representativeName || result.emails.length === 0) {
    const linkMatches = Array.from(
      homeHtml.matchAll(/href=["']([^"'#]+)["']/gi),
      (m) => m[1]
    )
    const scoredLinks: { url: string; score: number }[] = []
    const seenLinks = new Set<string>()

    for (const href of linkMatches) {
      let score = 0
      if (/(rukovod|direct|leadership|nachal|team|adm)/i.test(href)) {
        score = 3
      } else if (/(contact|kontak|rekvizit)/i.test(href)) {
        score = 2
      } else if (/(about|o-kompan|o_kompan)/i.test(href)) {
        score = 1
      }
      if (score === 0) continue

      try {
        const resolved = new URL(href, baseOrigin)
        const resolvedHost = resolved.hostname.replace(/^www\./i, '').toLowerCase()
        if (resolvedHost !== baseHost) continue
        if (/\.(pdf|jpg|jpeg|png|webp|svg|doc|docx|xls|xlsx)$/i.test(resolved.pathname)) {
          continue
        }
        const s = resolved.toString()
        if (!seenLinks.has(s)) {
          seenLinks.add(s)
          scoredLinks.push({ url: s, score })
        }
      } catch {
        // ignore invalid URL
      }
    }

    scoredLinks.sort((a, b) => b.score - a.score)
    const candidateLinks = scoredLinks.slice(0, 3).map((l) => l.url)

    if (candidateLinks.length > 0) {
      const subPages = await Promise.all(
        candidateLinks.map((u) => fetchText(u, { timeoutMs: 3500, signal }))
      )
      for (const subHtml of subPages) {
        if (!subHtml) continue
        for (const e of extractEmails(subHtml)) {
          if (!result.emails.includes(e)) result.emails.push(e)
        }
        if (!result.representativeName) {
          const rep = extractRepresentativeFromText(stripTags(subHtml))
          if (rep.name) {
            result.representativeName = rep.name
            result.representativeSurname = rep.surname
          }
        }
      }
    }
  }

  return result
}

async function parseBelarusinfoDetail(
  companyId: string,
  loc: BelarusLocation | null,
  enrichFromWebsite: boolean,
  signal?: AbortSignal
): Promise<ParsedOrganizationInput | null> {
  const sourceUrl = `https://www.belarusinfo.by/ru/poisk/${companyId}.html`
  const html = await fetchText(sourceUrl, { timeoutMs: 7000, signal })
  if (!html) return null

  const h1Match = html.match(/<h1[^>]*class="[^"]*section-hero__title[^"]*"[^>]*>([\s\S]*?)<\/h1>/i)
    || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  const name = h1Match ? stripTags(h1Match[1]) : ''
  if (!name) return null

  const addrMatch = html.match(/<li[^>]*data-type="address"[^>]*>[\s\S]*?<address[^>]*>([\s\S]*?)<\/address>/i)
    || html.match(/itemprop="streetAddress"[^>]*>([\s\S]*?)<\//i)
  const address = addrMatch ? stripTags(addrMatch[1]) : null

  // Extract phones from data-real-phone first (unmasked)
  const phoneMatches = Array.from(
    html.matchAll(/data-real-phone="([^"]+)"/gi),
    (m) => decodeHtmlEntities(m[1]).trim()
  )
  const uniquePhones = Array.from(new Set(phoneMatches.filter(Boolean)))
  const phone = uniquePhones.length > 0 ? uniquePhones.slice(0, 2).join(', ') : null

  // Extract emails (mailto links in #page_contacts + general scan)
  const contactsBlock = html.match(/id="page_contacts"[\s\S]{0,6000}/i)?.[0] || html
  const mailtoMatches = Array.from(
    contactsBlock.matchAll(/href="mailto:([^"?]+)"/gi),
    (m) => m[1]
  )
  const allEmails = Array.from(
    new Set([...extractEmails(mailtoMatches.join(' ')), ...extractEmails(contactsBlock)])
  )

  // Extract website
  const siteMatch = contactsBlock.match(
    /<li[^>]*data-type="website"[\s\S]{0,600}?href="(https?:\/\/[^"]+)"/i
  )
  const website = siteMatch?.[1] ? decodeHtmlEntities(siteMatch[1]).trim() : null

  // Extract rubrics/category
  const rubricMatches = Array.from(
    html.matchAll(/href="\/ru\/company\/[^"]+\.html"[^>]*>([^<]+)<\/a>/gi),
    (m) => stripTags(m[1])
  ).filter((r) => r && r.length > 2 && !/^(товары|услуги|компании)$/i.test(r))
  const category = rubricMatches.length > 0 ? rubricMatches.slice(0, 2).join(', ') : null

  // Representative extraction from org name & belarusinfo page description
  let rep = extractRepresentativeFromOrgName(name)
  if (!rep.name) {
    const aboutSection = html.match(/id="o_kompanii"[\s\S]{0,4000}|class="section-about[\s\S]{0,4000}/i)?.[0]
    if (aboutSection) {
      rep = extractRepresentativeFromText(stripTags(aboutSection))
    }
  }

  // Optional deep website enrichment for representative surname & extra emails
  if (enrichFromWebsite && website && (!rep.name || allEmails.length === 0)) {
    const siteData = await enrichFromCompanyWebsite(website, signal)
    for (const e of siteData.emails) {
      if (!allEmails.includes(e)) allEmails.push(e)
    }
    if (!rep.name && siteData.representativeName) {
      rep = {
        name: siteData.representativeName,
        surname: siteData.representativeSurname,
      }
    }
  }

  const city = extractCityFromAddress(address) || (loc && loc.type !== 'oblast' ? loc.name : null)
  const region = loc ? loc.regionName : null

  return {
    name,
    email: allEmails[0] || null,
    emails: allEmails,
    representative_name: rep.name,
    representative_surname: rep.surname,
    phone,
    website,
    address,
    city,
    region,
    category,
    source_url: sourceUrl,
  }
}

export async function parseBelarusOrganizations(
  options: ParseOptions
): Promise<ParsedOrganizationInput[]> {
  const {
    locationId,
    locationQuery = '',
    keyword = '',
    limit = 30,
    onlyWithEmail = false,
    enrichFromWebsite = true,
    signal,
    onEvent,
  } = options

  const safeLimit = Math.min(Math.max(1, limit), 120)
  const loc = resolveBelarusLocation(locationId, locationQuery)

  let cookie = 'ms_active_all_bel=1'
  if (loc) {
    if (loc.type === 'oblast') {
      cookie = `ms_regions=${loc.regionId}`
    } else if (loc.cityId) {
      cookie = `ms_cities=${loc.cityId}; ms_regions=${loc.regionId}`
    }
  }

  const trimmedKeyword = keyword.trim()
  const searchTerms: string[] = trimmedKeyword
    ? [
        loc
          ? trimmedKeyword
          : `${trimmedKeyword} ${locationQuery.trim()}`.trim(),
      ]
    : loc
      ? ['ООО', 'ОАО', 'ЧУП', 'УП', 'ЗАО', loc.name.replace(/\s*р-н$/, '')]
      : [locationQuery.trim() || 'ООО']

  await onEvent?.({
    type: 'status',
    message: `Поиск организаций (${loc ? loc.name : locationQuery || 'Беларусь'}${trimmedKeyword ? `, «${trimmedKeyword}»` : ''})…`,
  })

  const seenIds = new Set<string>()
  const collected: ParsedOrganizationInput[] = []
  const seenKeys = new Set<string>()
  let totalScanned = 0

  // Round-robin pages per search term until we reach safeLimit or exhaust pages
  const pageSize = 14
  const maxPagesPerTerm = trimmedKeyword ? 10 : 4
  let termOffsets = searchTerms.map(() => 0)
  let termExhausted = searchTerms.map(() => false)

  while (collected.length < safeLimit && !signal?.aborted) {
    let anyFetchedThisRound = false

    for (let t = 0; t < searchTerms.length; t++) {
      if (collected.length >= safeLimit || signal?.aborted) break
      if (termExhausted[t]) continue

      const offset = termOffsets[t]
      if (offset >= maxPagesPerTerm * pageSize) {
        termExhausted[t] = true
        continue
      }

      anyFetchedThisRound = true
      const term = searchTerms[t]
      const searchUrl =
        offset === 0
          ? `https://www.belarusinfo.by/ru/poisk/${encodeURIComponent(term)}.html`
          : `https://www.belarusinfo.by/ru/poisk/${encodeURIComponent(term)}.html?limitstart=${offset}`

      const searchHtml = await fetchText(searchUrl, {
        cookie,
        timeoutMs: 8000,
        signal,
      })

      termOffsets[t] += pageSize

      if (!searchHtml) {
        termExhausted[t] = true
        continue
      }

      const ids = Array.from(
        new Set(
          Array.from(
            searchHtml.matchAll(/\/ru\/poisk\/(\d+)\.html/g),
            (m) => m[1]
          )
        )
      ).filter((id) => !seenIds.has(id))

      if (ids.length === 0) {
        termExhausted[t] = true
        continue
      }

      // Process IDs in batches of 5 for fast parallel extraction
      for (let i = 0; i < ids.length; i += 5) {
        if (collected.length >= safeLimit || signal?.aborted) break
        const batch = ids.slice(i, i + 5)
        batch.forEach((id) => seenIds.add(id))

        await onEvent?.({
          type: 'status',
          message: `Обработка карточек (${collected.length}/${safeLimit})…`,
        })

        const details = await Promise.all(
          batch.map((id) =>
            parseBelarusinfoDetail(id, loc, enrichFromWebsite, signal)
          )
        )

        for (const item of details) {
          totalScanned++
          if (!item) continue
          if (
            !doesAddressMatchLocation(
              item.address,
              item.name,
              loc,
              locationQuery.trim()
            )
          ) {
            continue
          }
          if (onlyWithEmail && !item.email) continue

          const dedupKey = item.email
            ? `email:${item.email.toLowerCase()}`
            : `name:${item.name.toLowerCase()}`
          if (seenKeys.has(dedupKey)) continue
          seenKeys.add(dedupKey)

          collected.push(item)
          await onEvent?.({ type: 'item', item })
          await onEvent?.({
            type: 'progress',
            scanned: totalScanned,
            found: collected.length,
            limit: safeLimit,
          })

          if (collected.length >= safeLimit) break
        }
      }
    }

    if (!anyFetchedThisRound || termExhausted.every(Boolean)) {
      break
    }
  }

  await onEvent?.({
    type: 'done',
    totalFound: collected.length,
    totalScanned,
  })

  return collected
}
