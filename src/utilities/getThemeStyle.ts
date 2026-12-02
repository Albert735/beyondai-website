import type { SiteSetting } from '@/payload-types'

export function getThemeStyle(settings: SiteSetting | null): string {
  const theme = settings?.theme
  if (!theme) return ''

  const declarations: string[] = []

  const radius = Number(theme.layout?.radius)
  if (Number.isFinite(radius)) {
    declarations.push(`--radius: ${radius}px;`)
  }

  const containerMax = Number(theme.layout?.containerMaxWidth)
  if (Number.isFinite(containerMax)) {
    declarations.push(`--container-max: ${containerMax}px;`)
  }

  if (declarations.length === 0) return ''

  return `:root { ${declarations.join(' ')} }`
}
