/** Dictionary namespace for the manager and embedded pages. */
export const NS = 'businessLinks'
/** Simplified Chinese interface strings. */
export const zh = {
  panel: '业务系统', add: '添加业务系统', title: '名称', url: '网址',
  titlePlaceholder: '例如：销售系统', urlPlaceholder: 'https://example.com',
  save: '保存', cancel: '取消', edit: '编辑', remove: '删除', moveUp: '上移', moveDown: '下移',
  showInMenu: '左侧显示',
  import: '导入配置', export: '导出配置', importSuccess: '配置已导入，重复菜单已用新配置覆盖',
  invalidImport: '导入失败：请选择有效的 JSON 配置（最多 30 个系统、256 KB）', exportFailed: '导出失败，请检查浏览器下载权限',
  open: '在新窗口打开', manage: '管理业务系统', empty: '尚未添加业务系统',
  emptyHelp: '添加名称和网址后，入口会出现在左侧子菜单',
  help: '链接保存在当前浏览器中。目标网站须允许嵌入，登录状态由目标网站管理。',
  invalidTitle: '名称需为 1–40 个字符', invalidUrl: '请输入可在当前工作台打开的 HTTP(S) 网址，且不要包含用户名或密码',
  limit: '最多添加 30 个业务系统', saveFailed: '保存失败，请检查浏览器存储是否可用',
} as const
/** Keys shared by both interface dictionaries. */
export type BusinessLinksKey = keyof typeof zh
/** English interface strings. */
export const en: Record<BusinessLinksKey, string> = {
  panel: 'Business systems', add: 'Add business system', title: 'Name', url: 'URL',
  titlePlaceholder: 'For example, Sales', urlPlaceholder: 'https://example.com',
  save: 'Save', cancel: 'Cancel', edit: 'Edit', remove: 'Remove', moveUp: 'Move up', moveDown: 'Move down',
  showInMenu: 'Show in sidebar',
  import: 'Import config', export: 'Export config', importSuccess: 'Imported. Matching menus were replaced with the new configuration.',
  invalidImport: 'Import failed: choose a valid JSON config (up to 30 systems and 256 KB).', exportFailed: 'Export failed. Check browser download permissions.',
  open: 'Open in new window', manage: 'Manage business systems', empty: 'No business systems added',
  emptyHelp: 'Add a name and URL to show it in the left submenu',
  help: 'Links are stored in this browser. The target site must allow embedding and manages its own sign-in.',
  invalidTitle: 'Enter a name of 1–40 characters', invalidUrl: 'Enter an HTTP(S) URL supported by this DSH page, without a username or password',
  limit: 'You can add up to 30 business systems', saveFailed: 'Could not save. Check that browser storage is available.',
}
