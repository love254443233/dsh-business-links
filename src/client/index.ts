import type { Context } from '@deepseek-ai/cordis'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import { randomUUID } from '@deepseek-ai/dsh-util-crypto'
import type { MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { BusinessLinkIcon, BusinessLinksPage, BusinessLinkPage, BusinessLinksSubmenu,
  type BusinessLinksInjected, type BusinessLinkInjected, type BusinessLinksSubmenuInjected } from './BusinessLinks.tsx'
import { en, NS, zh, type BusinessLinksKey } from './locales.ts'
import { MAX_LINKS, mergeBusinessLinks, normalizeBusinessUrl, parseBusinessLinks, parseBusinessLinksImport,
  serializeBusinessLinks, STORAGE_KEY, type BusinessLink } from '../links.ts'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap { businessLinks: BusinessLinksKey }
}

const PANEL_ID = 'business-links' as MainPanelId
const linkPanelId = (id: string): MainPanelId => ('business-link:' + id) as MainPanelId
export const inject = ['slots', 'locale', 'layout']

/** Register a grouped sidebar menu and one main panel per saved browser link. */
export function apply(ctx: Context): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'business-links: dictionaries')
  const t = ctx.locale.bind(NS)
  let saved: string | null = null
  try { saved = window.localStorage.getItem(STORAGE_KEY) } catch { /* Storage failure is reported on save. */ }
  const initial = parseBusinessLinks(saved, window.location.protocol)
  const links = createSnapshotStore<readonly BusinessLink[]>(initial)
  const registrations = new Map<string, { link: BusinessLink; dispose: () => void }>()
  const registerLink = (link: BusinessLink): void => {
    const panelId = linkPanelId(link.id)
    const dispose = ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main', key: panelId, locale: NS,
      inject: (): BusinessLinkInjected => ({ link, manage: () => { ctx.layout.selectPanel(PANEL_ID) } }),
    }, BusinessLinkPage))
    registrations.set(link.id, { link, dispose })
  }
  const reconcile = (next: readonly BusinessLink[]): void => {
    for (const [id, current] of registrations) {
      const replacement = next.find(link => link.id === id)
      if (replacement?.title === current.link.title && replacement.url === current.link.url) continue
      if (replacement === undefined && ctx.layout.panelInfo.getSnapshot().activePanelId === linkPanelId(id)) {
        ctx.layout.selectPanel(PANEL_ID)
      }
      current.dispose()
      registrations.delete(id)
    }
    next.forEach((link) => { if (!registrations.has(link.id)) registerLink(link) })
  }
  const commit = (next: readonly BusinessLink[]): void => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    reconcile(next)
    links.set(next)
  }
  const injected: BusinessLinksInjected = {
    hooks: { links },
    save: (id, titleValue, urlValue) => {
      const title = titleValue.trim()
      const url = normalizeBusinessUrl(urlValue, window.location.protocol)
      if (title.length < 1 || title.length > 40) return 'invalidTitle'
      if (url === null || url.length > 2048) return 'invalidUrl'
      const previous = links.getSnapshot()
      if (id === null && previous.length >= MAX_LINKS) return 'limit'
      const link: BusinessLink = { id: id ?? randomUUID(), title, url,
        visible: id === null ? true : previous.find(item => item.id === id)?.visible ?? true }
      const next = id === null ? [...previous, link] : previous.map(item => item.id === id ? link : item)
      try { commit(next) } catch { return 'saveFailed' }
      return null
    },
    remove: (id) => {
      try { commit(links.getSnapshot().filter(link => link.id !== id)) } catch { return false }
      return true
    },
    move: (id, direction) => {
      const previous = links.getSnapshot()
      const index = previous.findIndex(link => link.id === id)
      const target = index + (direction === 'up' ? -1 : 1)
      if (index < 0 || target < 0 || target >= previous.length) return true
      const next = [...previous]
      const [link] = next.splice(index, 1)
      if (link === undefined) return true
      next.splice(target, 0, link)
      try { commit(next) } catch { return false }
      return true
    },
    setVisible: (id, visible) => {
      const previous = links.getSnapshot()
      if (!previous.some(link => link.id === id && link.visible !== visible)) return true
      try { commit(previous.map(link => link.id === id ? { ...link, visible } : link)) } catch { return false }
      if (!visible && ctx.layout.panelInfo.getSnapshot().activePanelId === linkPanelId(id)) ctx.layout.selectPanel(PANEL_ID)
      return true
    },
    importConfig: (content) => {
      const incoming = parseBusinessLinksImport(content, window.location.protocol)
      if (incoming === null) return 'invalidImport'
      const previous = links.getSnapshot()
      const next = mergeBusinessLinks(previous, incoming, randomUUID)
      if (next === null) return 'limit'
      if (JSON.stringify(next) === JSON.stringify(previous)) return null
      try { commit(next) } catch { return 'saveFailed' }
      return null
    },
    exportConfig: () => serializeBusinessLinks(links.getSnapshot()),
  }
  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main', key: PANEL_ID, locale: NS, inject: () => injected,
  }, BusinessLinksPage))
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist', id: PANEL_ID, order: 30, locale: NS, label: () => t('panel'),
  }, BusinessLinkIcon))
  ctx.slots.inject('sidebar.panellist.submenu', () => ctx.slots.register({
    name: 'sidebar.panellist.submenu', id: PANEL_ID, locale: NS,
    inject: (): BusinessLinksSubmenuInjected => ({
      hooks: { links },
      open: (id) => { ctx.layout.selectPanel(id === null ? PANEL_ID : linkPanelId(id)) },
    }),
  }, BusinessLinksSubmenu))
  ctx.effect(() => {
    reconcile(initial)
    return () => { for (const current of registrations.values()) current.dispose(); registrations.clear() }
  }, 'business-links: saved entries')
}
