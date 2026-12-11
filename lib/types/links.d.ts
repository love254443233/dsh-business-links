/** Browser-local business-system shortcuts. */
export interface BusinessLink {
    readonly id: string;
    readonly title: string;
    readonly url: string;
    readonly visible: boolean;
}
/** Local-storage key for the browser's business links. */
export declare const STORAGE_KEY = "dsh:business-links:v1";
/** Maximum number of links kept by one browser. */
export declare const MAX_LINKS = 30;
/** Maximum size of an imported JSON configuration. */
export declare const MAX_IMPORT_BYTES: number;
export interface ImportedBusinessLink {
    readonly id?: string;
    readonly title: string;
    readonly url: string;
    readonly visible: boolean;
}
/** Accept only URLs a DSH page can embed without mixed content.
 * @param value - User-entered absolute URL.
 * @param pageProtocol - Protocol of the current DSH page.
 * @returns Canonical URL, or null when invalid or unsafe for the page.
 */
export declare function normalizeBusinessUrl(value: string, pageProtocol: string): string | null;
/** Ignore damaged or outdated browser data instead of registering unsafe destinations.
 * @param value - Serialized local-storage value.
 * @param pageProtocol - Protocol of the current DSH page.
 * @returns Valid, unique links in their stored order.
 */
export declare function parseBusinessLinks(value: string | null, pageProtocol: string): BusinessLink[];
/** Export the ordered browser configuration, including hidden entries. */
export declare function serializeBusinessLinks(links: readonly BusinessLink[]): string;
/** Validate a DSH export or an OpenClaw-style navigation file before changing stored links. */
export declare function parseBusinessLinksImport(value: string, pageProtocol: string): ImportedBusinessLink[] | null;
/** Merge imported menus into their existing positions; later imported duplicates win. */
export declare function mergeBusinessLinks(existing: readonly BusinessLink[], incoming: readonly ImportedBusinessLink[], makeId: () => string): BusinessLink[] | null;
//# sourceMappingURL=links.d.ts.map