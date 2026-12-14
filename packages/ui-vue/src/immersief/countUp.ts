/**
 * A figure that counts up to its value the first time it is shown
 * (catalogue: kerncijfer, "Het bedrag telt bij het eerste tonen op", family
 * `getal`). Framework-level on purpose: Vue only, nothing from the host
 * application. Pair it with the `.im-tel` block of css/kerncijfer.css.
 * Ported unchanged from Nutricompare resources/js/immersive/countUp.ts
 * (5c8c8e0b).
 *
 * Contract for the host: keep the exact value as the element's text and hand
 * `shown` to an `aria-hidden` span beside it; the `.im-tel` block of
 * css/kerncijfer.css takes the exact value out of sight while the count runs:
 *
 *   <span v-if="shown !== value" class="im-tel">
 *     <span class="im-tel__teller" aria-hidden="true">{{ shown }}</span>
 *     <span class="im-tel__waarde">{{ value }}</span>
 *   </span>
 *   <template v-else>{{ value }}</template>
 *
 * So the value is in the document, and is what assistive technology reads,
 * from the first frame.
 *
 * Opt-in: nothing counts unless the host passes `to`, the number the text
 * shows. A text alone cannot tell "0.125" from "125" or "1.284" from "1,284",
 * so the count runs only when the one whole number read from the text equals
 * `to`; anything else is shown as it is.
 *
 * Motion rules it keeps
 *  - once per page visit, for `duration` ms (at most 600): a figure that is
 *    mounted again on the same pathname (a filter, a sort, another page of a
 *    list, each of which may remount the whole screen) is shown at once.
 *    `once` names the figure within the page; leaving the pathname forgets
 *    what was counted there;
 *  - never when the value changes afterwards (a partial reload, a filter, a
 *    poll): the new value is shown at once;
 *  - never during a server render or while the server's markup is being
 *    hydrated: the reader already saw the final figure there;
 *  - never under `prefers-reduced-motion: reduce`.
 *
 * Only a text with exactly one whole number in it is counted ("1.284",
 * "€ 12", "38 reviews"); the grouping it was written with is kept. Anything
 * else (a decimal amount, a range, words) is shown as it is.
 */
import { getCurrentInstance, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue';

export interface CountUpOptions {
    /** The number the text shows. Without it, or when it is not the whole number in the text, nothing counts. */
    to?: () => number | null | undefined;
    /** Names this figure within the page, so a remount on the same pathname does not count again. */
    once?: () => string;
    /** Length of the count in ms. Capped at 600. Default 500. */
    duration?: number;
}

interface Countable {
    before: string;
    after: string;
    target: number;
    separator: string;
}

const WHOLE_NUMBER = /\d{1,3}(?:([.,   '’])\d{3})(?:\1\d{3})*|\d+/g;

/** The one whole number in `text`, or null when there is none, more than one, or a decimal part. */
export function countable(text: string): Countable | null {
    const runs = [...text.matchAll(WHOLE_NUMBER)];
    if (runs.length !== 1) {
        return null;
    }

    const [run] = runs;
    const start = run.index ?? 0;
    const before = text.slice(0, start);
    const after = text.slice(start + run[0].length);
    // A digit group glued to the run by a separator is a decimal part or a second number.
    if (/\d[.,]$/.test(before) || /^[.,]\d/.test(after)) {
        return null;
    }

    const target = Number(run[0].replace(/\D/g, ''));
    if (!Number.isSafeInteger(target) || target === 0) {
        return null;
    }

    return { before, after, target, separator: run[1] ?? '' };
}

let countedPath: string | null = null;
const counted = new Set<string>();

/** True the first time `key` is asked for on the current pathname; false on every later mount there. */
export function firstShow(key: string, path: string): boolean {
    if (path !== countedPath) {
        countedPath = path;
        counted.clear();
    }
    if (counted.has(key)) {
        return false;
    }
    counted.add(key);

    return true;
}

/** `value` written the way the counted text writes its number. */
export function writeLike(parts: Countable, value: number): string {
    const digits = String(Math.round(value));
    const grouped = parts.separator === '' ? digits : digits.replace(/\B(?=(\d{3})+$)/g, parts.separator);

    return `${parts.before}${grouped}${parts.after}`;
}

export function useCountUp(text: () => string, options: CountUpOptions = {}): Ref<string> {
    const shown = ref(text());
    const duration = Math.min(options.duration ?? 500, 600);
    // Hydration hands the component the server's element before setup runs; a fresh mount has none yet.
    const hydrating = getCurrentInstance()?.vnode.el != null;
    let frame = 0;
    let counting = false;

    function stop(): void {
        if (frame !== 0) {
            cancelAnimationFrame(frame);
            frame = 0;
        }
        counting = false;
    }

    const to = options.to?.();
    const read = typeof to === 'number' ? countable(text()) : null;
    const parts = read !== null && read.target === to ? read : null;
    // Asked last, and also while hydrating: a figure the server drew counts as shown.
    const seenBefore = typeof window !== 'undefined'
        && parts !== null
        && !firstShow(options.once?.() ?? text(), window.location.pathname);
    const still = typeof window === 'undefined'
        || hydrating
        || parts === null
        || seenBefore
        || typeof window.matchMedia !== 'function'
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!still && parts !== null) {
        // From the first frame, so the final figure is never painted before the count.
        shown.value = writeLike(parts, 0);
        counting = true;

        onMounted(() => {
            const startedAt = performance.now();
            const step = (now: number): void => {
                if (!counting) {
                    return;
                }
                const progress = Math.min(1, (now - startedAt) / duration);
                if (progress >= 1) {
                    stop();
                    shown.value = text();

                    return;
                }
                // Ease out: fast at first, settling on the value.
                shown.value = writeLike(parts, parts.target * (1 - (1 - progress) ** 3));
                frame = requestAnimationFrame(step);
            };
            frame = requestAnimationFrame(step);
        });
    }

    watch(text, (next) => {
        stop();
        shown.value = next;
    });

    onBeforeUnmount(stop);

    return shown;
}
