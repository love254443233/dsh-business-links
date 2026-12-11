import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { Button, IconLinkOutlineRegular, Input, Switch } from '@deepseek-ai/dsh-client-ui-primitives';
import { MAX_IMPORT_BYTES } from "../links.js";
import css from './BusinessLinks.module.css';
/** Show configured systems underneath the single Business systems launcher. */
export function BusinessLinksSubmenu({ activePanelId, t, useLinks, open }) {
    const links = useLinks(value => value);
    return _jsxs("div", { className: css.submenuItems, children: [links.filter(link => link.visible).map(link => _jsxs("button", { type: "button", className: css.submenuItem, "aria-current": activePanelId === 'business-link:' + link.id ? 'page' : undefined, onClick: () => { open(link.id); }, children: [_jsx(IconLinkOutlineRegular, { size: 14, "aria-hidden": "true" }), _jsx("span", { children: link.title })] }, link.id)), _jsx("button", { type: "button", className: css.submenuItem, "aria-current": activePanelId === 'business-links' ? 'page' : undefined, onClick: () => { open(null); }, children: t('manage') })] });
}
/** Manage any number of independent sidebar destinations from one plugin. */
export function BusinessLinksPage({ t, useLinks, save, remove, move, setVisible, importConfig, exportConfig }) {
    const links = useLinks(value => value);
    const fileInput = useRef(null);
    const [editing, setEditing] = useState();
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');
    const [error, setError] = useState(null);
    const [notice, setNotice] = useState(null);
    const begin = (link) => {
        setEditing(link?.id ?? null);
        setTitle(link?.title ?? '');
        setUrl(link?.url ?? '');
        setError(null);
        setNotice(null);
    };
    const importFile = async (file) => {
        setNotice(null);
        if (file.size > MAX_IMPORT_BYTES) {
            setError('invalidImport');
            return;
        }
        try {
            const problem = importConfig(await file.text());
            if (problem !== null) {
                setError(problem);
                return;
            }
            setError(null);
            setNotice('importSuccess');
        }
        catch {
            setError('invalidImport');
        }
    };
    const exportFile = () => {
        try {
            const blob = new Blob([exportConfig()], { type: 'application/json;charset=utf-8' });
            const href = URL.createObjectURL(blob);
            const anchor = document.createElement('a');
            anchor.href = href;
            anchor.download = 'dsh-business-systems.json';
            anchor.click();
            setTimeout(() => { URL.revokeObjectURL(href); }, 1000);
        }
        catch {
            setError('exportFailed');
        }
    };
    return _jsx("main", { className: css.manager, children: _jsxs("div", { className: css.content, children: [_jsxs("header", { className: css.heading, children: [_jsxs("div", { children: [_jsx("h1", { children: t('panel') }), _jsx("p", { children: t('help') })] }), editing === undefined && _jsxs("div", { className: css.headingActions, children: [_jsx("input", { ref: fileInput, type: "file", accept: ".json,application/json", hidden: true, onChange: (event) => {
                                        const file = event.target.files?.[0];
                                        event.target.value = '';
                                        if (file)
                                            void importFile(file);
                                    } }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => { fileInput.current?.click(); }, children: t('import') }), _jsx(Button, { variant: "ghost", size: "sm", onClick: exportFile, children: t('export') }), _jsx(Button, { variant: "primary", size: "sm", onClick: () => { begin(); }, children: t('add') })] })] }), editing !== undefined && _jsxs("form", { className: css.editor, onSubmit: (event) => {
                        event.preventDefault();
                        const problem = save(editing, title, url);
                        if (problem !== null) {
                            setError(problem);
                            return;
                        }
                        setEditing(undefined);
                        setError(null);
                    }, children: [_jsxs("label", { className: css.field, children: [_jsx("span", { children: t('title') }), _jsx(Input, { "data-modal-autofocus": true, maxLength: 40, value: title, placeholder: t('titlePlaceholder'), onChange: (event) => { setTitle(event.target.value); setError(null); } })] }), _jsxs("label", { className: css.field, children: [_jsx("span", { children: t('url') }), _jsx(Input, { type: "url", maxLength: 2048, value: url, placeholder: t('urlPlaceholder'), onChange: (event) => { setUrl(event.target.value); setError(null); } })] }), error && _jsx("p", { className: css.error, role: "alert", children: t(error) }), _jsxs("div", { className: css.actions, children: [_jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => { setEditing(undefined); setError(null); }, children: t('cancel') }), _jsx(Button, { type: "submit", variant: "primary", size: "sm", children: t('save') })] })] }), links.length === 0 ? _jsxs("div", { className: css.empty, children: [_jsx("strong", { children: t('empty') }), _jsx("span", { children: t('emptyHelp') })] })
                    : _jsx("ul", { className: css.list, children: links.map((link, index) => _jsxs("li", { className: css.row, children: [_jsx("span", { className: css.rowIcon, "aria-hidden": "true", children: _jsx(IconLinkOutlineRegular, { size: 16 }) }), _jsxs("span", { className: css.rowText, children: [_jsx("strong", { children: link.title }), _jsx("span", { children: link.url })] }), _jsxs("div", { className: css.visibility, children: [_jsx("span", { children: t('showInMenu') }), _jsx(Switch, { checked: link.visible, label: t('showInMenu') + '：' + link.title, onChange: (visible) => { if (!setVisible(link.id, visible))
                                                setError('saveFailed'); } })] }), _jsxs("div", { className: css.rowActions, children: [_jsx(Button, { variant: "ghost", size: "sm", disabled: index === 0, "aria-label": t('moveUp') + ' ' + link.title, onClick: () => { if (!move(link.id, 'up'))
                                                setError('saveFailed'); }, children: t('moveUp') }), _jsx(Button, { variant: "ghost", size: "sm", disabled: index === links.length - 1, "aria-label": t('moveDown') + ' ' + link.title, onClick: () => { if (!move(link.id, 'down'))
                                                setError('saveFailed'); }, children: t('moveDown') }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => { begin(link); }, children: t('edit') }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => { if (!remove(link.id))
                                                setError('saveFailed'); }, children: t('remove') })] })] }, link.id)) }), error && editing === undefined && _jsx("p", { className: css.error, role: "alert", children: t(error) }), notice && editing === undefined && _jsx("p", { className: css.notice, role: "status", children: t(notice) })] }) });
}
/** Open one configured destination inside the central DSH panel. */
export function BusinessLinkPage({ link, manage, t }) {
    return _jsxs("main", { className: css.embedded, "aria-label": link.title, children: [_jsxs("header", { className: css.embeddedHeader, children: [_jsx("span", { className: css.embeddedTitle, children: link.title }), _jsxs("div", { className: css.embeddedActions, children: [_jsx("a", { href: link.url, target: "_blank", rel: "noopener noreferrer", children: t('open') }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => { manage(); }, children: t('manage') })] })] }), _jsx("iframe", { className: css.frame, title: link.title, src: link.url, referrerPolicy: "strict-origin-when-cross-origin" })] });
}
/** The shared outline icon for the manager and its child systems. */
export function BusinessLinkIcon({ size }) {
    return _jsx(IconLinkOutlineRegular, { size: size });
}
//# sourceMappingURL=BusinessLinks.js.map