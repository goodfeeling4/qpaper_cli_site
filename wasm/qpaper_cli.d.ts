/* tslint:disable */
/* eslint-disable */

/**
 * Parses a PDF file into a document.
 *
 * Input: `{ bytes, options? }`, see
 * [`BytesToDocumentInput`](crate::wasm::structs::BytesToDocumentInput). Output: `{ doc, warnings }`,
 * the same shape as [`Pdf_HtmlToDocumentSync`].
 *
 * ```js
 * const input = JSON.stringify({ bytes: btoa(pdfBinaryString) });
 * const result = JSON.parse(Pdf_BytesToDocumentSync(input));
 * console.log(result.data.doc.pages.length);
 * ```
 */
export function Pdf_BytesToDocumentSync(input: string): string;

/**
 * Decodes an image file (PNG, JPEG and so on) into the image JSON that `doc.resources.xobjects`
 * holds, so JS can add an image to a parsed document and draw it with a `use-xobject` op.
 *
 * Input: `{ bytes }`. Output: `{ image, warnings }`.
 *
 * ```js
 * const r = JSON.parse(Pdf_DecodeImageSync(JSON.stringify({ bytes: pngB64 })));
 * // { status: 0, data: { image: { width, height, ... }, warnings: [] } }
 * ```
 */
export function Pdf_DecodeImageSync(input: string): string;

/**
 * Writes a document to a PDF file.
 *
 * Input: `{ doc, options?, returnByteArray? }`, see
 * [`DocumentToBytesInput`](crate::wasm::structs::DocumentToBytesInput). Output: `{ bytes, warnings }`
 * where `bytes` is a base64 string, or an array of numbers with `returnByteArray`.
 */
export function Pdf_DocumentToBytesSync(input: string): string;

/**
 * Renders HTML to a document.
 *
 * Input: `{ html, images?, fonts?, options? }`, see
 * [`HtmlToDocumentInput`](crate::wasm::structs::HtmlToDocumentInput). Output: `{ doc, warnings }`.
 * The fonts of [`Pdf_RegisterFontsSync`] are available to the HTML too.
 *
 * ```js
 * const html = "<!doctype html><html><body><h1>Hello!</h1></body></html>";
 * const result = JSON.parse(Pdf_HtmlToDocumentSync(JSON.stringify({ html })));
 * // { status: 0, data: { doc: { metadata, resources, bookmarks, pages: [...] },
 * //                      warnings: [{ page, opId, severity, msg }] } }
 * ```
 */
export function Pdf_HtmlToDocumentSync(input: string): string;

/**
 * Renders a page to SVG.
 *
 * Input: `{ page, resources?, options? }`, see
 * [`PageToSvgInput`](crate::wasm::structs::PageToSvgInput); pass the `resources` of the document so
 * that fonts and images are found. Output: `{ svg, warnings }`.
 */
export function Pdf_PageToSvgSync(input: string): string;

/**
 * Registers fonts for all later [`Pdf_HtmlToDocumentSync`] calls.
 *
 * Input: `{ fonts, replace? }`, see
 * [`RegisterFontsInput`](crate::wasm::structs::RegisterFontsInput). Output: `{ registered, total }`.
 * The fonts are merged under the `fonts` of each render, which win on a name clash. Call this
 * once at startup instead of sending the fonts with every render.
 *
 * ```js
 * const r = JSON.parse(Pdf_RegisterFontsSync(JSON.stringify({
 *   fonts: { "Roboto.ttf": ROBOTO_B64 },
 * })));
 * // { status: 0, data: { registered: 1, total: 1 } }
 * ```
 */
export function Pdf_RegisterFontsSync(input: string): string;

/**
 * Lists the resources a page uses.
 *
 * Input: `{ page }`. Output: `{ xobjects, fonts, layers }`, the ids to take from the
 * document's resources to render the page on its own.
 */
export function Pdf_ResourcesForPageSync(input: string): string;

export function generate_pdf(input_json: string, solution_json: string | null | undefined, images: Array<any>): Uint8Array;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly Pdf_BytesToDocumentSync: (a: number, b: number, c: number) => void;
    readonly Pdf_DecodeImageSync: (a: number, b: number, c: number) => void;
    readonly Pdf_DocumentToBytesSync: (a: number, b: number, c: number) => void;
    readonly Pdf_HtmlToDocumentSync: (a: number, b: number, c: number) => void;
    readonly Pdf_PageToSvgSync: (a: number, b: number, c: number) => void;
    readonly Pdf_RegisterFontsSync: (a: number, b: number, c: number) => void;
    readonly Pdf_ResourcesForPageSync: (a: number, b: number, c: number) => void;
    readonly generate_pdf: (a: number, b: number, c: number, d: number, e: number, f: any) => void;
    readonly __wbindgen_export: (a: number, b: number) => number;
    readonly __wbindgen_export2: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_export3: (a: number, b: number, c: number) => void;
    readonly __wbindgen_export4: (a: number) => void;
    readonly __wbindgen_export5: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_add_to_stack_pointer: (a: number) => number;
    readonly __wbindgen_export6: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
