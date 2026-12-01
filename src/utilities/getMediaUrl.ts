export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string =>
  !url ? '' : cacheTag ? `${url}?${encodeURIComponent(cacheTag)}` : url
