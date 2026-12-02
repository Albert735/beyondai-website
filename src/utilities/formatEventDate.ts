export const EVENT_TIME_ZONE = 'Africa/Accra'

const withZone = (options: Intl.DateTimeFormatOptions): Intl.DateTimeFormatOptions => ({
  ...options,
  timeZone: EVENT_TIME_ZONE,
})

const toDate = (value: string | Date): Date => (value instanceof Date ? value : new Date(value))

export const eventMonth = (value: string | Date): string =>
  toDate(value).toLocaleDateString('en-US', withZone({ month: 'short' })).toUpperCase()

export const eventDay = (value: string | Date): number =>
  Number(toDate(value).toLocaleDateString('en-US', withZone({ day: 'numeric' })))

export const eventTime = (value: string | Date): string =>
  toDate(value).toLocaleTimeString('en-US', withZone({ hour: 'numeric', minute: '2-digit' }))

export const eventDate = (
  value: string | Date,
  { weekday = true }: { weekday?: boolean } = {},
): string =>
  toDate(value).toLocaleDateString(
    'en-US',
    withZone({
      ...(weekday ? { weekday: 'long' as const } : {}),
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
  )

export const eventDateShort = (value: string | Date): string =>
  toDate(value).toLocaleDateString(
    'en-US',
    withZone({ month: 'short', day: 'numeric', year: 'numeric' }),
  )

export const eventDateCompact = (value: string | Date): string =>
  toDate(value).toLocaleDateString(
    'en-US',
    withZone({ weekday: 'short', month: 'short', day: 'numeric' }),
  )

export const eventWeekday = (value: string | Date): string =>
  toDate(value).toLocaleDateString('en-US', withZone({ weekday: 'short' }))

export const eventYear = (value: string | Date): string =>
  toDate(value).toLocaleDateString('en-US', withZone({ year: 'numeric' }))

export const eventDateParts = (value: string | Date) => ({
  month: eventMonth(value),
  day: eventDay(value),
  time: eventTime(value),
  weekday: eventWeekday(value),
  year: eventYear(value),
})

export const eventDateRange = (start: string | Date, end?: string | Date | null): string => {
  const year = eventYear(start)
  const startPart = toDate(start).toLocaleDateString(
    'en-US',
    withZone({ month: 'long', day: 'numeric' }),
  )

  if (!end || eventDateShort(start) === eventDateShort(end)) return `${startPart}, ${year}`

  const endYear = eventYear(end)
  const sameMonth = endYear === year && eventMonth(start) === eventMonth(end)
  const endPart = toDate(end).toLocaleDateString(
    'en-US',
    withZone(sameMonth ? { day: 'numeric' } : { month: 'long', day: 'numeric' }),
  )

  return endYear === year
    ? `${startPart} - ${endPart}, ${year}`
    : `${startPart}, ${year} - ${endPart}, ${endYear}`
}
