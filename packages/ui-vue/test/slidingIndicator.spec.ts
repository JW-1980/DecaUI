import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import { INDICATOR_MEMORY_MS, measureIndicator, recallIndicator, rememberIndicator, useSlidingIndicator } from '../src/immersief/slidingIndicator';

/**
 * jsdom lays nothing out. The strip is 500 wide at (20, 10); item `index`
 * starts `layout.step` after the one before it and is `layout.width` wide.
 * `layout.hidden` gives every box no size, as `display: none` does.
 */
const layout = { step: 120, width: 100, hidden: false };
let originalBox: typeof HTMLElement.prototype.getBoundingClientRect;

function rect(left: number, top: number, width: number, height: number): DOMRect {
    return { left, top, width, height, right: left + width, bottom: top + height, x: left, y: top, toJSON: () => ({}) } as DOMRect;
}

class FakeResizeObserver {
    static instances: FakeResizeObserver[] = [];
    observed = new Set<Element>();
    disconnected = false;

    constructor(public callback: ResizeObserverCallback) {
        FakeResizeObserver.instances.push(this);
    }

    observe(element: Element): void {
        this.observed.add(element);
    }

    unobserve(): void {}

    disconnect(): void {
        this.disconnected = true;
        this.observed.clear();
    }

    fire(): void {
        this.callback([], this as unknown as ResizeObserver);
    }
}

const fontListeners = new Set<() => void>();

beforeEach(() => {
    layout.step = 120;
    layout.width = 100;
    layout.hidden = false;
    FakeResizeObserver.instances = [];
    fontListeners.clear();
    originalBox = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
        if (layout.hidden) {
            return rect(0, 0, 0, 0);
        }
        const strip = this.closest('nav');
        if (strip === null || this === strip) {
            return rect(20, 10, 500, 44);
        }
        const index = Array.from(strip.querySelectorAll('a')).indexOf(this as HTMLAnchorElement);

        return rect(20 + index * layout.step, 10, layout.width, 44);
    };
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    Object.defineProperty(document, 'fonts', {
        configurable: true,
        value: {
            ready: Promise.resolve(),
            addEventListener: (_: string, listener: () => void) => fontListeners.add(listener),
            removeEventListener: (_: string, listener: () => void) => fontListeners.delete(listener),
        },
    });
});

afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = originalBox;
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
    Reflect.deleteProperty(document, 'fonts');
});

const Strip = defineComponent({
    props: {
        active: { type: Number, required: true },
        memoryKey: { type: String, default: undefined },
        shape: { type: String as () => 'line' | 'box', default: 'line' },
    },
    setup(props, { expose }) {
        const strip = ref<HTMLElement | null>(null);
        const indicator = useSlidingIndicator(strip, {
            activeSelector: '[aria-current]',
            shape: props.shape,
            memoryKey: props.memoryKey === undefined ? undefined : () => props.memoryKey as string,
        });
        expose({ indicator });

        return () =>
            h('nav', { ref: strip, 'data-im-streep': indicator.visible.value ? 'on' : undefined }, [
                ...[0, 1, 2].map((index) => h('a', { href: `#${index}`, 'aria-current': index === props.active ? 'page' : undefined }, `Tab ${index}`)),
                indicator.visible.value
                    ? h('span', { class: ['im-streep', { 'im-streep--glijdt': indicator.gliding.value }], style: indicator.style.value, onTransitionend: indicator.settle })
                    : null,
            ]);
    },
});

type Exposed = { indicator: ReturnType<typeof useSlidingIndicator> };

function mountStrip(props: { active: number; memoryKey?: string; shape?: 'line' | 'box' }) {
    return mount(Strip, { props, attachTo: document.body });
}

/** The reader picks item `index`, the host makes it active and asks for the glide. */
async function choose(wrapper: ReturnType<typeof mountStrip>, index: number, how: 'click' | 'Enter' | ' ' | 'Tab' = 'click'): Promise<void> {
    const item = wrapper.findAll('a')[index];
    await (how === 'click' ? item.trigger('click') : item.trigger('keydown', { key: how }));
    await wrapper.setProps({ active: index });
    (wrapper.vm as unknown as Exposed).indicator.place(true);
    await nextTick();
}

describe('sliding indicator: placing', () => {
    it('lays the line on the bottom edge of the active item on mount, without gliding', async () => {
        const wrapper = mountStrip({ active: 1 });
        await nextTick();

        // x = item left (140) - strip left (20); y = item bottom (54) - strip top (10).
        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(120px, 44px) scaleX(100)');
        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
        expect(wrapper.get('nav').attributes('data-im-streep')).toBe('on');
    });

    it('sizes a box to the whole item instead of scaling it', async () => {
        const wrapper = mountStrip({ active: 2, shape: 'box' });
        await nextTick();

        const style = wrapper.get('.im-streep').attributes('style') ?? '';
        expect(style).toContain('translate(240px, 0px)');
        expect(style).toContain('width: 100px');
        expect(style).toContain('height: 44px');
        expect(style).not.toContain('scaleX');
    });

    it('counts the scroll offset of the strip, also the negative one of a right-to-left strip', () => {
        const strip = document.createElement('nav');
        strip.innerHTML = '<a href="#0">A</a><a href="#1" aria-current="page">B</a>';
        document.body.append(strip);

        Object.defineProperty(strip, 'scrollLeft', { configurable: true, value: 300 });
        expect(measureIndicator(strip, '[aria-current]')?.x).toBe(420);

        Object.defineProperty(strip, 'scrollLeft', { configurable: true, value: -300 });
        expect(measureIndicator(strip, '[aria-current]')?.x).toBe(-180);
    });

    it('has no marker, and does not tell the host to hide the item\'s own mark, while the strip has no box', async () => {
        layout.hidden = true;
        const wrapper = mountStrip({ active: 1 });
        await nextTick();

        expect(wrapper.find('.im-streep').exists()).toBe(false);
        expect(wrapper.get('nav').attributes('data-im-streep')).toBeUndefined();

        // The strip is shown later (a tab panel opens): the observer reports, the marker appears in place.
        layout.hidden = false;
        FakeResizeObserver.instances[0].fire();
        await nextTick();

        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(120px, 44px)');
        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
        expect(wrapper.get('nav').attributes('data-im-streep')).toBe('on');
    });
});

describe('sliding indicator: gliding is the reader\'s own choice', () => {
    it('glides after a click on an item, and stops gliding when the transition ends', async () => {
        const wrapper = mountStrip({ active: 0 });
        await nextTick();

        await choose(wrapper, 2);

        const bar = wrapper.get('.im-streep');
        expect(bar.attributes('style')).toContain('translate(240px, 44px)');
        expect(bar.classes()).toContain('im-streep--glijdt');

        await bar.trigger('transitionend');
        expect(bar.classes()).not.toContain('im-streep--glijdt');
    });

    it('glides after Enter or Space on an item, not after another key', async () => {
        const wrapper = mountStrip({ active: 0 });
        await nextTick();

        await choose(wrapper, 1, 'Enter');
        expect(wrapper.get('.im-streep').classes()).toContain('im-streep--glijdt');

        await wrapper.get('.im-streep').trigger('transitionend');
        await choose(wrapper, 2, ' ');
        expect(wrapper.get('.im-streep').classes()).toContain('im-streep--glijdt');

        await wrapper.get('.im-streep').trigger('transitionend');
        await choose(wrapper, 0, 'Tab');
        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(0px, 44px)');
        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('does not glide when the host asks for it without a choice: a filter, a sort, paging elsewhere', async () => {
        const wrapper = mountStrip({ active: 0 });
        await nextTick();

        await wrapper.setProps({ active: 2 });
        (wrapper.vm as unknown as Exposed).indicator.place(true);
        await nextTick();

        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(240px, 44px)');
        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('uses a choice once: the next change without a choice is only placed', async () => {
        const wrapper = mountStrip({ active: 0 });
        await nextTick();
        await choose(wrapper, 1);
        await wrapper.get('.im-streep').trigger('transitionend');

        await wrapper.setProps({ active: 2 });
        (wrapper.vm as unknown as Exposed).indicator.place(true);
        await nextTick();

        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('does not glide when asked to move to where it already is', async () => {
        const wrapper = mountStrip({ active: 1 });
        await nextTick();

        await choose(wrapper, 1);

        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });
});

describe('sliding indicator: across a page swap', () => {
    function frames(): FrameRequestCallback[] {
        const queue: FrameRequestCallback[] = [];
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => queue.push(callback));

        return queue;
    }

    it('starts where the strip before it stood and glides, when the reader chose an item there', async () => {
        const queue = frames();
        const first = mountStrip({ active: 0, memoryKey: 'product-tabs' });
        await nextTick();
        await first.findAll('a')[2].trigger('click');
        first.unmount();

        const second = mountStrip({ active: 2, memoryKey: 'product-tabs' });
        await nextTick();
        expect(second.get('.im-streep').attributes('style')).toContain('translate(0px, 44px)');

        queue.splice(0).forEach((frame) => frame(0));
        await nextTick();
        expect(second.get('.im-streep').attributes('style')).toContain('translate(240px, 44px)');
        expect(second.get('.im-streep').classes()).toContain('im-streep--glijdt');
    });

    it('remembers nothing when the reader chose no item: a remount after a filter or paging does not glide', async () => {
        const queue = frames();
        const first = mountStrip({ active: 0, memoryKey: 'list-tabs' });
        await nextTick();
        first.unmount();

        const second = mountStrip({ active: 2, memoryKey: 'list-tabs' });
        await nextTick();

        expect(queue).toHaveLength(0);
        expect(second.get('.im-streep').attributes('style')).toContain('translate(240px, 44px)');
        expect(second.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('does not share a place between strips with different keys', async () => {
        const queue = frames();
        const first = mountStrip({ active: 0, memoryKey: 'one' });
        await nextTick();
        await first.findAll('a')[1].trigger('click');
        first.unmount();

        mountStrip({ active: 2, memoryKey: 'two' });
        await nextTick();

        expect(queue).toHaveLength(0);
    });

    it('forgets a place after the memory window, and hands it out once', () => {
        rememberIndicator('k', { x: 1, y: 2, width: 3 }, 1000);
        expect(recallIndicator('k', 1000 + INDICATOR_MEMORY_MS + 1)).toBeNull();

        rememberIndicator('k', { x: 1, y: 2, width: 3 }, 1000);
        expect(recallIndicator('k', 1200)).toEqual({ x: 1, y: 2, width: 3 });
        expect(recallIndicator('k', 1200)).toBeNull();
    });

    it('cancels the pending glide when the strip is unmounted first', async () => {
        const queue = frames();
        const cancel = vi.spyOn(window, 'cancelAnimationFrame');
        const first = mountStrip({ active: 0, memoryKey: 'gone' });
        await nextTick();
        await first.findAll('a')[2].trigger('click');
        first.unmount();

        const second = mountStrip({ active: 2, memoryKey: 'gone' });
        await nextTick();
        expect(queue).toHaveLength(1);
        second.unmount();

        expect(cancel).toHaveBeenCalledWith(1);
    });
});

describe('sliding indicator: following the layout', () => {
    it('watches the strip and every item, and lets go of them on unmount', async () => {
        const wrapper = mountStrip({ active: 0 });
        await nextTick();
        const observer = FakeResizeObserver.instances[0];

        expect(observer.observed.has(wrapper.get('nav').element)).toBe(true);
        for (const item of wrapper.findAll('a')) {
            expect(observer.observed.has(item.element)).toBe(true);
        }

        wrapper.unmount();
        expect(observer.disconnected).toBe(true);
    });

    it('re-places without gliding when the items change width while the strip keeps its size (a font swaps in)', async () => {
        const wrapper = mountStrip({ active: 2 });
        await nextTick();
        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(240px, 44px) scaleX(100)');

        layout.step = 140;
        layout.width = 118;
        FakeResizeObserver.instances[0].fire();
        await nextTick();

        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(280px, 44px) scaleX(118)');
        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('re-places when the document reports its fonts loaded', async () => {
        const wrapper = mountStrip({ active: 1 });
        await nextTick();

        layout.width = 90;
        fontListeners.forEach((listener) => listener());
        await nextTick();

        expect(wrapper.get('.im-streep').attributes('style')).toContain('scaleX(90)');

        wrapper.unmount();
        expect(fontListeners.size).toBe(0);
    });

    it('does nothing when the observer reports and the marker is where it should be', async () => {
        const wrapper = mountStrip({ active: 0 });
        await nextTick();
        await choose(wrapper, 2);
        expect(wrapper.get('.im-streep').classes()).toContain('im-streep--glijdt');

        // A report in the middle of a glide, with nothing moved, must not cut the glide short.
        FakeResizeObserver.instances[0].fire();
        await nextTick();

        expect(wrapper.get('.im-streep').classes()).toContain('im-streep--glijdt');
    });
});
