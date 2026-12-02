import { NextResponse } from 'next/server'

const MAX_BODY_BYTES = 16 * 1024
const MAX_REPORTS = 10

const field = (value: unknown): string | undefined =>
  typeof value === 'string' ? value.slice(0, 300) : undefined

export async function POST(request: Request) {
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) return new NextResponse(null, { status: 413 })

    const body: unknown = JSON.parse(raw)
    const reports = (Array.isArray(body) ? body : [body]).slice(0, MAX_REPORTS)

    for (const report of reports) {
      const violation = report?.body ?? report?.['csp-report'] ?? report
      console.warn('[csp]', {
        directive: field(violation?.effectiveDirective ?? violation?.['violated-directive']),
        blocked: field(violation?.blockedURL ?? violation?.['blocked-uri']),
        document: field(violation?.documentURL ?? violation?.['document-uri']),
      })
    }
  } catch {}

  return new NextResponse(null, { status: 204 })
}
