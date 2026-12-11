import type { Context } from '@deepseek-ai/cordis';
import { type BusinessLinksKey } from './locales.ts';
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        businessLinks: BusinessLinksKey;
    }
}
export declare const inject: string[];
/** Register a grouped sidebar menu and one main panel per saved browser link. */
export declare function apply(ctx: Context): void;
//# sourceMappingURL=index.d.ts.map