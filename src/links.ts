/** Browser-local business-system shortcuts. */
export interface BusinessLink {
  readonly id: string
  readonly title: string
  readonly url: string
  readonly visible: boolean
}

/** Local-storage key for the browser's business links. */
export const STORAGE_KEY = 'dsh:business-links:v1'
/** Maximum number of links kept by one browser. */
export const MAX_LINKS = 30
/** Maximum size of an imported JSON configuration. */
export const MAX_IMPORT_BYTES = 256 * 1024

export interface ImportedBusinessLink {
  readonly id?: string
  readonly title: string
  readonly url: string
  readonly visible: boolean
}

/** Accept only URLs a DSH page can embed without mixed content.
 * @param value - User-entered absolute URL.
 * @param pageProtocol - Protocol of the current DSH page.
 * @returns Canonical URL, or null when invalid or unsafe for the page.
 */
export function normalizeBusinessUrl(value: string, pageProtocol: string): string | null {
  try {
    const url = new URL(value.trim())
    if (url.username || url.password) return null
    if (url.protocol !== 'https:' && !(url.protocol === 'http:' && pageProtocol === 'http:')) return null
    return url.href
  } catch {
    return null
  }
}

/** Ignore damaged or outdated browser data instead of registering unsafe destinations.
 * @param value - Serialized local-storage value.
 * @param pageProtocol - Protocol of the current DSH page.
 * @returns Valid, unique links in their stored order.
 */
export function parseBusinessLinks(value: string | null, pageProtocol: string): BusinessLink[] {
  if (value === null) return []
  let parsed: unknown
  try { parsed = JSON.parse(value) } catch { return [] }
  if (!Array.isArray(parsed)) return []
  const links: BusinessLink[] = []
  const ids = new Set<string>()
  for (const item of parsed) {
    if (typeof item !== 'object' || item === null) continue
    const record = item as Record<string, unknown>
    if (typeof record.id !== 'string' || !/^[a-f0-9-]{36}$/.test(record.id) || ids.has(record.id)) continue
    if (typeof record.title !== 'string' || record.title.trim().length === 0 || record.title.trim().length > 40) continue
    if (typeof record.url !== 'string' || record.url.length > 2048) continue
    const url = normalizeBusinessUrl(record.url, pageProtocol)
    if (url === null) continue
    ids.add(record.id)
    links.push({ id: record.id, title: record.title.trim(), url, visible: record.visible !== false })
    if (links.length === MAX_LINKS) break
  }
  return links
}

/** Export the ordered browser configuration, including hidden entries. */
export function serializeBusinessLinks(links: readonly BusinessLink[]): string {
  return JSON.stringify({ version: 1, links: links.map(({ id, title, url, visible }) => ({ id, title, url, visible })) }, null, 2) + '\n'
}

/** Validate a DSH export or an OpenClaw-style navigation file before changing stored links. */
export function parseBusinessLinksImport(value: string, pageProtocol: string): ImportedBusinessLink[] | null {
  if (value.length > MAX_IMPORT_BYTES) return null
  let parsed: unknown
  try { parsed = JSON.parse(value) } catch { return null }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return null
  const config = parsed as Record<string, unknown>
  if (config.version !== 1 || !Array.isArray(config.links) || config.links.length > MAX_LINKS) return null
  const incoming: ImportedBusinessLink[] = []
  for (const item of config.links) {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) return null
    const record = item as Record<string, unknown>
    const title = typeof record.title === 'string' ? record.title.trim()
      : typeof record.label === 'string' ? record.label.trim() : ''
    if (title.length < 1 || title.length > 40 || typeof record.url !== 'string' || record.url.length > 2048) return null
    if (record.id !== undefined && typeof record.id !== 'string') return null
    if (record.visible !== undefined && typeof record.visible !== 'boolean') return null
    const url = normalizeBusinessUrl(record.url, pageProtocol)
    if (url === null) return null
    incoming.push({ title, url, visible: record.visible !== false,
      ...(typeof record.id === 'string' && /^[a-f0-9-]{36}$/.test(record.id) ? { id: record.id } : {}) })
  }
  return incoming
}

/** Merge imported menus into their existing positions; later imported duplicates win. */
export function mergeBusinessLinks(existing: readonly BusinessLink[], incoming: readonly ImportedBusinessLink[],
  makeId: () => string): BusinessLink[] | null {
  const next = [...existing]
  const aliases = new Map<string, string>()
  const resolveId = (id: string): string => {
    const seen = new Set<string>()
    while (aliases.has(id) && !seen.has(id)) {
      seen.add(id)
      id = aliases.get(id) ?? id
    }
    return id
  }
  for (const item of incoming) {
    const importedId = item.id === undefined ? undefined : resolveId(item.id)
    const matches = next.flatMap((link, index) => link.id === importedId || link.title.toLowerCase() === item.title.toLowerCase()
      || link.url === item.url ? [index] : [])
    const first = matches[0]
    if (first === undefined) { next.push({ ...item, id: importedId ?? makeId() }); continue }
    const previous = next[first]
    if (previous === undefined) return null
    next[first] = { ...item, id: previous.id }
    if (item.id !== undefined && item.id !== previous.id) aliases.set(item.id, previous.id)
    for (let match = matches.length - 1; match > 0; match--) {
      const index = matches[match]
      if (index !== undefined) {
        const removed = next[index]
        if (removed !== undefined && removed.id !== previous.id) aliases.set(removed.id, previous.id)
        next.splice(index, 1)
      }
    }
  }
  return next.length <= MAX_LINKS ? next : null
}
