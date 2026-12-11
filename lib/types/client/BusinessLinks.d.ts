import type { HostObservable, InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
import { type BusinessLink } from '../links.ts';
import type { BusinessLinksKey } from './locales.ts';
/** Browser-local link actions and the reactive list visible on the manager page. */
export interface BusinessLinksInjected {
    readonly hooks: {
        readonly links: HostObservable<readonly BusinessLink[]>;
    };
    readonly save: (id: string | null, title: string, url: string) => BusinessLinksKey | null;
    readonly remove: (id: string) => boolean;
    readonly move: (id: string, direction: 'up' | 'down') => boolean;
    readonly setVisible: (id: string, visible: boolean) => boolean;
    readonly importConfig: (content: string) => BusinessLinksKey | null;
    readonly exportConfig: () => string;
}
/** A saved link and navigation back to its management page. */
export interface BusinessLinkInjected {
    readonly link: BusinessLink;
    readonly manage: () => void;
}
/** Reactive child links and navigation for the expandable sidebar group. */
export interface BusinessLinksSubmenuInjected {
    readonly hooks: {
        readonly links: HostObservable<readonly BusinessLink[]>;
    };
    readonly open: (id: string | null) => void;
}
type ManagerProps = PropsRuntime<'main'> & PropsLocale<'businessLinks'> & InjectFace<BusinessLinksInjected>;
type LinkProps = PropsRuntime<'main'> & PropsLocale<'businessLinks'> & InjectFace<BusinessLinkInjected>;
type SubmenuProps = PropsRuntime<'sidebar.panellist.submenu'> & PropsLocale<'businessLinks'> & InjectFace<BusinessLinksSubmenuInjected>;
/** Show configured systems underneath the single Business systems launcher. */
export declare function BusinessLinksSubmenu({ activePanelId, t, useLinks, open }: SubmenuProps): import("react").JSX.Element;
/** Manage any number of independent sidebar destinations from one plugin. */
export declare function BusinessLinksPage({ t, useLinks, save, remove, move, setVisible, importConfig, exportConfig }: ManagerProps): import("react").JSX.Element;
/** Open one configured destination inside the central DSH panel. */
export declare function BusinessLinkPage({ link, manage, t }: LinkProps): import("react").JSX.Element;
/** The shared outline icon for the manager and its child systems. */
export declare function BusinessLinkIcon({ size }: PropsRuntime<'sidebar.panellist'>): import("react").JSX.Element;
export {};
//# sourceMappingURL=BusinessLinks.d.ts.map