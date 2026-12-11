import { useRef, useState } from 'react'
import type { HostObservable, InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import { Button, IconLinkOutlineRegular, Input, Switch } from '@deepseek-ai/dsh-client-ui-primitives'
import { MAX_IMPORT_BYTES, type BusinessLink } from '../links.ts'
import type { BusinessLinksKey } from './locales.ts'
import css from './BusinessLinks.module.css'

/** Browser-local link actions and the reactive list visible on the manager page. */
export interface BusinessLinksInjected {
  readonly hooks: { readonly links: HostObservable<readonly BusinessLink[]> }
  readonly save: (id: string | null, title: string, url: string) => BusinessLinksKey | null
  readonly remove: (id: string) => boolean
  readonly move: (id: string, direction: 'up' | 'down') => boolean
  readonly setVisible: (id: string, visible: boolean) => boolean
  readonly importConfig: (content: string) => BusinessLinksKey | null
  readonly exportConfig: () => string
}

/** A saved link and navigation back to its management page. */
export interface BusinessLinkInjected {
  readonly link: BusinessLink
  readonly manage: () => void
}

/** Reactive child links and navigation for the expandable sidebar group. */
export interface BusinessLinksSubmenuInjected {
  readonly hooks: { readonly links: HostObservable<readonly BusinessLink[]> }
  readonly open: (id: string | null) => void
}

type ManagerProps = PropsRuntime<'main'> & PropsLocale<'businessLinks'> & InjectFace<BusinessLinksInjected>
type LinkProps = PropsRuntime<'main'> & PropsLocale<'businessLinks'> & InjectFace<BusinessLinkInjected>
type SubmenuProps = PropsRuntime<'sidebar.panellist.submenu'> & PropsLocale<'businessLinks'> & InjectFace<BusinessLinksSubmenuInjected>

/** Show configured systems underneath the single Business systems launcher. */
export function BusinessLinksSubmenu({ activePanelId, t, useLinks, open }: SubmenuProps) {
  const links = useLinks(value => value)
  return <div className={css.submenuItems}>
    {links.filter(link => link.visible).map(link => <button key={link.id} type="button" className={css.submenuItem}
      aria-current={activePanelId === 'business-link:' + link.id ? 'page' : undefined}
      onClick={() => { open(link.id) }}>
      <IconLinkOutlineRegular size={14} aria-hidden="true" />
      <span>{link.title}</span>
    </button>)}
    <button type="button" className={css.submenuItem} aria-current={activePanelId === 'business-links' ? 'page' : undefined}
      onClick={() => { open(null) }}>{t('manage')}</button>
  </div>
}

/** Manage any number of independent sidebar destinations from one plugin. */
export function BusinessLinksPage({ t, useLinks, save, remove, move, setVisible, importConfig, exportConfig }: ManagerProps) {
  const links = useLinks(value => value)
  const fileInput = useRef<HTMLInputElement>(null)
  const [editing, setEditing] = useState<string | null | undefined>()
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState<BusinessLinksKey | null>(null)
  const [notice, setNotice] = useState<BusinessLinksKey | null>(null)
  const begin = (link?: BusinessLink): void => {
    setEditing(link?.id ?? null)
    setTitle(link?.title ?? '')
    setUrl(link?.url ?? '')
    setError(null)
    setNotice(null)
  }
  const importFile = async (file: File): Promise<void> => {
    setNotice(null)
    if (file.size > MAX_IMPORT_BYTES) { setError('invalidImport'); return }
    try {
      const problem = importConfig(await file.text())
      if (problem !== null) { setError(problem); return }
      setError(null)
      setNotice('importSuccess')
    } catch { setError('invalidImport') }
  }
  const exportFile = (): void => {
    try {
      const blob = new Blob([exportConfig()], { type: 'application/json;charset=utf-8' })
      const href = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = href
      anchor.download = 'dsh-business-systems.json'
      anchor.click()
      setTimeout(() => { URL.revokeObjectURL(href) }, 1000)
    } catch { setError('exportFailed') }
  }
  return <main className={css.manager}>
    <div className={css.content}>
      <header className={css.heading}>
        <div><h1>{t('panel')}</h1><p>{t('help')}</p></div>
        {editing === undefined && <div className={css.headingActions}>
          <input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (file) void importFile(file)
          }} />
          <Button variant="ghost" size="sm" onClick={() => { fileInput.current?.click() }}>{t('import')}</Button>
          <Button variant="ghost" size="sm" onClick={exportFile}>{t('export')}</Button>
          <Button variant="primary" size="sm" onClick={() => { begin() }}>{t('add')}</Button>
        </div>}
      </header>
      {editing !== undefined && <form className={css.editor} onSubmit={(event) => {
        event.preventDefault()
        const problem = save(editing, title, url)
        if (problem !== null) { setError(problem); return }
        setEditing(undefined)
        setError(null)
      }}>
        <label className={css.field}><span>{t('title')}</span>
          <Input data-modal-autofocus maxLength={40} value={title} placeholder={t('titlePlaceholder')}
            onChange={(event) => { setTitle(event.target.value); setError(null) }} />
        </label>
        <label className={css.field}><span>{t('url')}</span>
          <Input type="url" maxLength={2048} value={url} placeholder={t('urlPlaceholder')}
            onChange={(event) => { setUrl(event.target.value); setError(null) }} />
        </label>
        {error && <p className={css.error} role="alert">{t(error)}</p>}
        <div className={css.actions}>
          <Button type="button" variant="ghost" size="sm" onClick={() => { setEditing(undefined); setError(null) }}>{t('cancel')}</Button>
          <Button type="submit" variant="primary" size="sm">{t('save')}</Button>
        </div>
      </form>}
      {links.length === 0 ? <div className={css.empty}><strong>{t('empty')}</strong><span>{t('emptyHelp')}</span></div>
        : <ul className={css.list}>{links.map((link, index) => <li key={link.id} className={css.row}>
          <span className={css.rowIcon} aria-hidden="true"><IconLinkOutlineRegular size={16} /></span>
          <span className={css.rowText}><strong>{link.title}</strong><span>{link.url}</span></span>
          <div className={css.visibility}><span>{t('showInMenu')}</span>
            <Switch checked={link.visible} label={t('showInMenu') + '：' + link.title}
              onChange={(visible) => { if (!setVisible(link.id, visible)) setError('saveFailed') }} />
          </div>
          <div className={css.rowActions}>
            <Button variant="ghost" size="sm" disabled={index === 0} aria-label={t('moveUp') + ' ' + link.title}
              onClick={() => { if (!move(link.id, 'up')) setError('saveFailed') }}>{t('moveUp')}</Button>
            <Button variant="ghost" size="sm" disabled={index === links.length - 1} aria-label={t('moveDown') + ' ' + link.title}
              onClick={() => { if (!move(link.id, 'down')) setError('saveFailed') }}>{t('moveDown')}</Button>
            <Button variant="ghost" size="sm" onClick={() => { begin(link) }}>{t('edit')}</Button>
            <Button variant="ghost" size="sm" onClick={() => { if (!remove(link.id)) setError('saveFailed') }}>{t('remove')}</Button>
          </div>
        </li>)}</ul>}
      {error && editing === undefined && <p className={css.error} role="alert">{t(error)}</p>}
      {notice && editing === undefined && <p className={css.notice} role="status">{t(notice)}</p>}
    </div>
  </main>
}

/** Open one configured destination inside the central DSH panel. */
export function BusinessLinkPage({ link, manage, t }: LinkProps) {
  return <main className={css.embedded} aria-label={link.title}>
    <header className={css.embeddedHeader}>
      <span className={css.embeddedTitle}>{link.title}</span>
      <div className={css.embeddedActions}>
        <a href={link.url} target="_blank" rel="noopener noreferrer">{t('open')}</a>
        <Button variant="ghost" size="sm" onClick={() => { manage() }}>{t('manage')}</Button>
      </div>
    </header>
    <iframe className={css.frame} title={link.title} src={link.url} referrerPolicy="strict-origin-when-cross-origin" />
  </main>
}

/** The shared outline icon for the manager and its child systems. */
export function BusinessLinkIcon({ size }: PropsRuntime<'sidebar.panellist'>) {
  return <IconLinkOutlineRegular size={size} />
}
