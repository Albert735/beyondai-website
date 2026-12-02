import type { Event } from '@/payload-types'

const EVENT_TYPE_LABELS: Record<Event['eventType'], string> = {
  'ai-watch': 'AI Watch',
  'nyansa-futures': 'Nyansa Futures',
  'beyond-the-algorithm': 'Beyond the Algorithm',
  other: 'Event',
}

const EVENT_TYPE_DESCRIPTORS: Partial<Record<Event['eventType'], string>> = {
  'ai-watch': 'Monthly forum',
  'nyansa-futures': 'Annual conference',
  'beyond-the-algorithm': 'Storytelling series',
}

export const eventTypeLabel = (type?: Event['eventType'] | null): string =>
  (type && EVENT_TYPE_LABELS[type]) || 'Event'

export const eventTypeDescriptor = (type?: Event['eventType'] | null): string | null =>
  (type && EVENT_TYPE_DESCRIPTORS[type]) || null

export const eventVenue = (event: Pick<Event, 'location' | 'isVirtual'>): string | null => {
  const parts = [event.isVirtual ? 'Online' : null, event.location || null].filter(Boolean)
  return parts.length ? parts.join(' · ') : null
}

export const isUpcoming = (event: Pick<Event, 'date' | 'eventStatus'>, now = Date.now()): boolean =>
  event.eventStatus !== 'cancelled' && new Date(event.date).getTime() >= now
