/**
 * The sliding marker of the active place (catalogue: tabbladen / tabs,
 * "Glijdende onderstreping"; paginering, "Verschuivende pil"; family
 * `actieve-plek`): one marker that glides from the item the reader left to
 * the item they chose.
 *
 * Framework-level on purpose: Vue only, nothing from the host application.
 * Pair it with the `.im-streep` (line, css/tabbladen.css) or `.im-pil` (box,
 * css/paginering.css) block of this package. Ported unchanged from
 * Nutricompare resources/js/immersive/slidingIndicator.ts (5c8c8e0b).
 *
 * Markup contract
 *   <nav ref="strip" :data-im-streep="indicator.visible.value ? 'on' : undefined">  (positioned)
 *     ...items, the active one matching `activeSelector`...
 *     <span v-if="indicator.visible.value" class="im-streep"
 *           :class="{ 'im-streep--glijdt': indicator.gliding.value }"
 *           :style="indicator.style.value" aria-hidden="true"
 *           @transitionend="indicator.settle()" />
 *   </nav>
 *
 * Motion rules it keeps
 *  - The marker glides only after the reader's own choice in this strip: a
 *    click, or Enter / Space, on one of its items. `place(true)` from the
 *    host is a request, honoured only when such a choice was just made; a
 *    change of the active item that came from a filter, a sort, paging
 *    elsewhere or the server is placed, not animated.
 *  - Across a page swap (items are links, the strip remounts) the next strip
 *    with the same `memoryKey` starts its marker where this one stood, again
 *    only when the reader chose an item here.
 *  - First placement, a resize, a font that arrives late: placed, not animated.
 *  - `visible` is true only while the marker has a measured place, so the
 *    host never hides the item's own mark for a marker that is not there
 *    (a strip mounted hidden, a server render).
 *
 * Nothing runs during a server render: every DOM read is in `onMounted` or
 * later.
 */
import { computed, onBeforeUnmount, onMounted, ref, type ComputedRef, type Ref } from 'vue';

export interface IndicatorBox {
    x: number;
    y: number;
    width: number;
    /** Only measured for `shape: 'box'`. */
    height?: number;
}

/**
 * `line` is a bar against the item's bottom edge (`.im-streep`; its thickness
 * is the stylesheet's); `box` covers the whole item (`.im-pil`).
 */
export type IndicatorShape = 'line' | 'box';

export interface SlidingIndicatorOptions {
    /** Selector, inside the strip, of the active item. */
    activeSelector: string;
    /** Selector, inside the strip, of every item the reader can choose. Default: links, buttons and tabs. */
    itemSelector?: string;
    /** What the marker covers. Default `line`. */
    shape?: IndicatorShape;
    /**
     * Names the strip across page swaps. Give a value that does not depend on
     * the language or on what is selected. Omit for a strip that never
     * remounts.
     */
    memoryKey?: () => string;
}

export interface SlidingIndicator {
    visible: ComputedRef<boolean>;
    gliding: Ref<boolean>;
    style: ComputedRef<{ transform: string; width?: string; height?: string } | undefined>;
    /** Measure the active item and move the marker there; `glide` asks for the move to be animated. */
    place: (glide: boolean) => void;
    /** Call from the marker's `transitionend`. */
    settle: () => void;
}

/** Longer than a page swap, shorter than a reader coming back to the strip. */
export const INDICATOR_MEMORY_MS = 500;

const DEFAULT_ITEMS = 'a, button, [role="tab"]';

const remembered = new Map<string, { box: IndicatorBox; at: number }>();

export function rememberIndicator(key: string, box: IndicatorBox, now: number = Date.now()): void {
    remembered.set(key, { box, at: now });
}

/** The box a strip with this key left behind, once, and only within the memory window. */
export function recallIndicator(key: string, now: number = Date.now()): IndicatorBox | null {
    const entry = remembered.get(key);
    remembered.delete(key);
    if (entry === undefined || now - entry.at > INDICATOR_MEMORY_MS) {
        return null;
    }

    return entry.box;
}

export function measureIndicator(strip: HTMLElement | null, activeSelector: string, shape: IndicatorShape = 'line'): IndicatorBox | null {
    const active = strip?.querySelector<HTMLElement>(activeSelector);
    if (!strip || !active) {
        return null;
    }

    const stripBox = strip.getBoundingClientRect();
    const box = active.getBoundingClientRect();
    if (box.width === 0) {
        return null;
    }

    const x = box.left - stripBox.left + strip.scrollLeft;
    if (shape === 'box') {
        return { x, y: box.top - stripBox.top + strip.scrollTop, width: box.width, height: box.height };
    }

    // The item's bottom edge; the stylesheet draws the bar above that line.
    return { x, y: box.bottom - stripBox.top + strip.scrollTop, width: box.width };
}

function sameBox(a: IndicatorBox | null, b: IndicatorBox | null): boolean {
    if (a === null || b === null) {
        return a === b;
    }

    return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

export function useSlidingIndicator(strip: Ref<HTMLElement | null>, options: SlidingIndicatorOptions): SlidingIndicator {
    const box = ref<IndicatorBox | null>(null);
    const gliding = ref(false);
    const shape = options.shape ?? 'line';
    const itemSelector = options.itemSelector ?? DEFAULT_ITEMS;
    let observer: ResizeObserver | null = null;
    let frame = 0;
    /** When the reader last chose an item of this strip; 0 when that choice was used up. */
    let chosenAt = 0;
    let fonts: FontFaceSet | null = null;

    const measure = (): IndicatorBox | null => measureIndicator(strip.value, options.activeSelector, shape);
    const justChosen = (): boolean => chosenAt !== 0 && Date.now() - chosenAt <= INDICATOR_MEMORY_MS;

    function place(glide: boolean): void {
        const next = measure();
        gliding.value = glide && justChosen() && box.value !== null && next !== null && !sameBox(box.value, next);
        if (glide) {
            chosenAt = 0;
        }
        box.value = next;
        observeItems();
    }

    /** A change of layout the reader did not ask for: follow it without movement. */
    function follow(): void {
        // While the marker waits at a remembered place for its first glide, that glide owns the move.
        if (frame === 0 && !sameBox(box.value, measure())) {
            place(false);
        }
    }

    function observeItems(): void {
        if (observer === null || strip.value === null) {
            return;
        }
        // The widths of the items move the marker even when the strip keeps its size
        // (a font that swaps in, a label that changes). Observing again is a no-op.
        observer.observe(strip.value);
        strip.value.querySelectorAll(itemSelector).forEach((item) => observer?.observe(item));
    }

    function onChoice(event: Event): void {
        if (event instanceof KeyboardEvent && event.key !== 'Enter' && event.key !== ' ') {
            return;
        }
        if (event.target instanceof Element && event.target.closest(itemSelector) !== null) {
            chosenAt = Date.now();
        }
    }

    onMounted(() => {
        const target = measure();
        const origin = target === null || options.memoryKey === undefined ? null : recallIndicator(options.memoryKey());
        if (target !== null && origin !== null) {
            box.value = origin;
            // The remembered place was left by the reader's choice on the page before.
            chosenAt = Date.now();
            frame = requestAnimationFrame(() => {
                frame = 0;
                place(true);
            });
        } else {
            place(false);
        }

        strip.value?.addEventListener('click', onChoice, true);
        strip.value?.addEventListener('keydown', onChoice, true);

        if (typeof ResizeObserver !== 'undefined') {
            observer = new ResizeObserver(follow);
            observeItems();
        }

        fonts = typeof document !== 'undefined' && 'fonts' in document ? document.fonts : null;
        fonts?.addEventListener?.('loadingdone', follow);
        void fonts?.ready?.then(() => {
            if (fonts !== null) {
                follow();
            }
        });
    });

    onBeforeUnmount(() => {
        if (frame !== 0) {
            cancelAnimationFrame(frame);
            frame = 0;
        }
        observer?.disconnect();
        observer = null;
        fonts?.removeEventListener?.('loadingdone', follow);
        fonts = null;
        strip.value?.removeEventListener('click', onChoice, true);
        strip.value?.removeEventListener('keydown', onChoice, true);
        if (box.value !== null && options.memoryKey !== undefined && justChosen()) {
            rememberIndicator(options.memoryKey(), box.value);
        }
    });

    return {
        visible: computed(() => box.value !== null),
        gliding,
        style: computed(() => {
            if (box.value === null) {
                return undefined;
            }
            // A box keeps its corners round, so it is sized, not scaled; only its place glides.
            if (shape === 'box') {
                return {
                    transform: `translate(${box.value.x}px, ${box.value.y}px)`,
                    width: `${box.value.width}px`,
                    height: `${box.value.height ?? 0}px`,
                };
            }

            return { transform: `translate(${box.value.x}px, ${box.value.y}px) scaleX(${box.value.width})` };
        }),
        place,
        settle: () => {
            gliding.value = false;
        },
    };
}
