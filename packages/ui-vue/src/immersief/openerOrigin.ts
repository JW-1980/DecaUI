/**
 * A window that grows out of the control that opened it and shrinks back into
 * it (catalogue: dialoog "Schalen vanuit de knop", actiedialoog "Venster uit
 * zijn knop", family `overlay`).
 *
 * Framework-free DOM helpers: the host keeps its own scale transition on the
 * window element and only lets these set that transition's `transform-origin`.
 * Ported from Nutricompare resources/js/immersive/openerOrigin.ts (5c8c8e0b);
 * one change: `watchOpeners()` returns a function that stops watching. The
 * listeners are counted per document and removed when the last caller stops,
 * so a component that mounts and unmounts many times (Dialoog, Menu) leaves
 * no listener behind. The source added its listeners once and never removed
 * them.
 *
 * Contract
 *   0. `watchOpeners()` in the browser (a mount hook is the place): it notes
 *      the control the reader last pressed or activated by keyboard. Call
 *      the function it returns when the caller unmounts.
 *   1. `openerCentre()` at the moment the window is asked to open, BEFORE
 *      focus moves into it. Pass `{ opener: element }` when the host knows
 *      the control, `{ opener: null }` for a window nothing on screen opened.
 *   2. `scaleFromOpener(windowElement, centre)` once the window element is
 *      displayed (its enter transition may already have started, as long as
 *      it scales about its own centre at that point).
 *   3. The host's window must not transition `transform-origin`: list the
 *      transitioned properties, never `all`.
 *
 * Who opened it, without an explicit opener: the control the reader pressed
 * or activated in the last second. Not simply the focused element: a mouse
 * click does not focus a button in every browser, and a window opened by a
 * timer or by the server must not grow out of whatever happens to hold focus.
 * With no such gesture the centre is `null`, the origin is cleared, and the
 * host's own centred transition is what shows.
 */
export interface Point {
    x: number;
    y: number;
}

export interface OpenerOptions {
    /** The control that opens the window; `null` says nothing on screen did. */
    opener?: HTMLElement | null;
    doc?: Document;
    now?: number;
}

/** A gesture older than this did not open the window that is opening now. */
export const OPENER_GESTURE_MS = 1000;

/** How far outside the window's own box the origin may lie, in px. */
export const ORIGIN_MARGIN_PX = 24;

const gestures = new WeakMap<Document, { target: Element; at: number }>();
const watchers = new WeakMap<Document, { count: number; note: (event: Event) => void }>();

/**
 * Start noting the reader's presses and keyboard activations. Every call adds one watcher; the returned function
 * removes it (calling it twice does nothing). The document listeners exist while at least one watcher does.
 * A no-op without a document.
 */
export function watchOpeners(doc: Document | undefined = typeof document === 'undefined' ? undefined : document): () => void {
    if (doc === undefined) {
        return () => {};
    }

    let entry = watchers.get(doc);
    if (entry === undefined) {
        const note = (event: Event): void => {
            if (event instanceof KeyboardEvent && event.key !== 'Enter' && event.key !== ' ') {
                return;
            }
            if (event.target instanceof Element) {
                gestures.set(doc, { target: event.target, at: Date.now() });
            }
        };
        doc.addEventListener('pointerdown', note, true);
        doc.addEventListener('keydown', note, true);
        entry = { count: 0, note };
        watchers.set(doc, entry);
    }
    entry.count += 1;

    let stopped = false;

    return () => {
        const current = watchers.get(doc);
        if (stopped || current === undefined) {
            return;
        }
        stopped = true;
        current.count -= 1;
        if (current.count === 0) {
            doc.removeEventListener('pointerdown', current.note, true);
            doc.removeEventListener('keydown', current.note, true);
            watchers.delete(doc);
            gestures.delete(doc);
        }
    };
}

function centreOf(element: Element): Point | null {
    if (!element.isConnected) {
        return null;
    }
    const box = element.getBoundingClientRect();
    if (box.width === 0 && box.height === 0) {
        return null;
    }

    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

export function openerCentre(options: OpenerOptions = {}): Point | null {
    if (options.opener !== undefined) {
        return options.opener === null ? null : centreOf(options.opener);
    }

    const doc = options.doc ?? (typeof document === 'undefined' ? undefined : document);
    const gesture = doc === undefined ? undefined : gestures.get(doc);
    if (gesture === undefined || (options.now ?? Date.now()) - gesture.at > OPENER_GESTURE_MS) {
        return null;
    }

    // The press may have landed on an icon inside the control: the control is what the window grows from.
    return centreOf(gesture.target.closest('button, a, [role="button"], [role="menuitem"], summary, input, select') ?? gesture.target);
}

function clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
}

export function scaleFromOpener(windowElement: HTMLElement | null, centre: Point | null): void {
    if (windowElement === null) {
        return;
    }

    windowElement.style.transformOrigin = '';
    if (centre === null) {
        return;
    }

    // Scaled about its own centre, the element's visual centre is its layout centre.
    const box = windowElement.getBoundingClientRect();
    const width = windowElement.offsetWidth;
    const height = windowElement.offsetHeight;
    const left = box.left + box.width / 2 - width / 2;
    const top = box.top + box.height / 2 - height / 2;
    // Kept near the window's own box: a far-away opener would make the small scale slide the whole window.
    const x = clamp(centre.x - left, -ORIGIN_MARGIN_PX, width + ORIGIN_MARGIN_PX);
    const y = clamp(centre.y - top, -ORIGIN_MARGIN_PX, height + ORIGIN_MARGIN_PX);
    windowElement.style.transformOrigin = `${Math.round(x)}px ${Math.round(y)}px`;
}
