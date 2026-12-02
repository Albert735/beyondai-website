import { beforeEach, describe, expect, it, vi } from 'vitest'

const { create, notifySubmission, addListMember } = vi.hoisted(() => ({
  create: vi.fn(),
  notifySubmission: vi.fn(),
  addListMember: vi.fn(),
}))

vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => ({ create }) }))
vi.mock('@/utilities/notifySubmission', () => ({ notifySubmission }))
vi.mock('@mailchimp/mailchimp_marketing', () => ({
  default: { setConfig: vi.fn(), lists: { addListMember } },
}))

let ipCounter = 0
const post = (body: unknown) =>
  new Request('https://beyondai.africa/api/form', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-real-ip': `192.0.2.${++ipCounter}` },
    body: JSON.stringify(body),
  })

beforeEach(() => {
  create.mockReset().mockResolvedValue({ id: 1 })
  notifySubmission.mockReset().mockResolvedValue(undefined)
  addListMember.mockReset().mockResolvedValue({})
})

describe('POST /api/contact', async () => {
  const { POST } = await import('@/app/(frontend)/api/contact/route')

  it('stores a valid message and notifies the team', async () => {
    const res = await POST(post({ name: 'Ada', email: 'ada@example.com', message: 'Hello' }))

    expect(res.status).toBe(200)
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'contact-submissions',
        data: expect.objectContaining({ name: 'Ada', source: 'contact-form' }),
      }),
    )
    expect(notifySubmission).toHaveBeenCalledOnce()
  })

  it('rejects a submission missing required fields without touching the database', async () => {
    const res = await POST(post({ name: 'Ada', email: 'ada@example.com' }))

    expect(res.status).toBe(400)
    expect(create).not.toHaveBeenCalled()
  })

  it('coerces unknown source and interest values instead of storing them', async () => {
    await POST(
      post({
        name: 'Ada',
        email: 'ada@example.com',
        message: 'Hi',
        source: 'admin-override',
        partnershipInterest: 'everything',
      }),
    )

    const { data } = create.mock.calls[0][0]
    expect(data.source).toBe('contact-form')
    expect(data.partnershipInterest).toBeUndefined()
  })

  it('returns 500 and skips the notification when the database write fails', async () => {
    create.mockRejectedValueOnce(new Error('db down'))
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})

    const res = await POST(post({ name: 'Ada', email: 'ada@example.com', message: 'Hello' }))

    expect(res.status).toBe(500)
    expect(notifySubmission).not.toHaveBeenCalled()
    error.mockRestore()
  })
})

describe('POST /api/volunteer', async () => {
  const { POST } = await import('@/app/(frontend)/api/volunteer/route')

  it('keeps only known, de-duplicated areas of interest', async () => {
    const res = await POST(
      post({
        name: 'Kofi',
        email: 'kofi@example.com',
        areasOfInterest: ['logistics', 'logistics', 'hacking', 'event-support'],
      }),
    )

    expect(res.status).toBe(200)
    expect(create.mock.calls[0][0].data.areasOfInterest).toEqual(['logistics', 'event-support'])
  })

  it('requires a name and email', async () => {
    const res = await POST(post({ email: 'kofi@example.com' }))

    expect(res.status).toBe(400)
    expect(create).not.toHaveBeenCalled()
  })
})

describe('POST /api/newsletter', async () => {
  vi.stubEnv('MAILCHIMP_API_KEY', 'key-us1')
  vi.stubEnv('MAILCHIMP_SERVER_PREFIX', 'us1')
  vi.stubEnv('MAILCHIMP_AUDIENCE_ID', 'audience')
  const { POST } = await import('@/app/(frontend)/api/newsletter/route')

  it('subscribes with double opt-in', async () => {
    const res = await POST(post({ email: 'ama@example.com', firstName: 'Ama' }))

    expect(res.status).toBe(200)
    expect(addListMember).toHaveBeenCalledWith(
      'audience',
      expect.objectContaining({ email_address: 'ama@example.com', status: 'pending' }),
    )
  })

  it('maps an existing member to 409', async () => {
    addListMember.mockRejectedValueOnce({ status: 400, response: { body: { title: 'Member Exists' } } })

    const res = await POST(post({ email: 'ama@example.com' }))

    expect(res.status).toBe(409)
  })

  it('maps other Mailchimp validation errors to 400 rather than a retryable 500', async () => {
    addListMember.mockRejectedValueOnce({ status: 400, response: { body: { title: 'Invalid Resource' } } })
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})

    const res = await POST(post({ email: 'ama@example.com' }))

    expect(res.status).toBe(400)
    error.mockRestore()
  })
})
