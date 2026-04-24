import type { Asset } from './useApi'

export function buildCoverMap(assets: Asset[]) {
  const map: Record<string, string> = {}
  for (const asset of assets) {
    const filename = asset.url.split('/').pop() ?? ''
    const key = filename.replace(/(-[a-z]{2,3})?\.jpg$/i, '').replace(/[^0-9]/g, '')
    if (key) map[key] = asset.url
  }
  return map
}

export function getCover(map: Record<string, string>, isbn: string): string | undefined {
  const key = isbn.replace(/[^0-9]/g, '')
  return map[key]
}
