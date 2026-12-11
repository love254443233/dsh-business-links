/** Dictionary namespace for the manager and embedded pages. */
export declare const NS = "businessLinks";
/** Simplified Chinese interface strings. */
export declare const zh: {
    readonly panel: "业务系统";
    readonly add: "添加业务系统";
    readonly title: "名称";
    readonly url: "网址";
    readonly titlePlaceholder: "例如：销售系统";
    readonly urlPlaceholder: "https://example.com";
    readonly save: "保存";
    readonly cancel: "取消";
    readonly edit: "编辑";
    readonly remove: "删除";
    readonly moveUp: "上移";
    readonly moveDown: "下移";
    readonly showInMenu: "左侧显示";
    readonly import: "导入配置";
    readonly export: "导出配置";
    readonly importSuccess: "配置已导入，重复菜单已用新配置覆盖";
    readonly invalidImport: "导入失败：请选择有效的 JSON 配置（最多 30 个系统、256 KB）";
    readonly exportFailed: "导出失败，请检查浏览器下载权限";
    readonly open: "在新窗口打开";
    readonly manage: "管理业务系统";
    readonly empty: "尚未添加业务系统";
    readonly emptyHelp: "添加名称和网址后，入口会出现在左侧子菜单";
    readonly help: "链接保存在当前浏览器中。目标网站须允许嵌入，登录状态由目标网站管理。";
    readonly invalidTitle: "名称需为 1–40 个字符";
    readonly invalidUrl: "请输入可在当前工作台打开的 HTTP(S) 网址，且不要包含用户名或密码";
    readonly limit: "最多添加 30 个业务系统";
    readonly saveFailed: "保存失败，请检查浏览器存储是否可用";
};
/** Keys shared by both interface dictionaries. */
export type BusinessLinksKey = keyof typeof zh;
/** English interface strings. */
export declare const en: Record<BusinessLinksKey, string>;
//# sourceMappingURL=locales.d.ts.map