import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createSSRApp, defineComponent, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { countable, firstShow, useCountUp, writeLike } from '../src/immersief/countUp';

const Figure = defineComponent({
    props: {
        value: { type: String, required: true },
        duration: { type: Number, default: undefined },
        to: { type: Number, default: undefined },
        name: { type: String, default: undefined },
        bare: { type: Boolean, default: false },
    },
    setup(props) {
        const shown = useCountUp(() => props.value, {
            duration: props.duration,
            // Most cases count the number the text reads as; `to` overrides it to test a mismatch.
            to: props.bare ? undefined : () => props.to ?? countable(props.value)?.target,
            once: props.name === undefined ? undefined : () => props.name as string,
        });

        return () => h('p', [h('span', { 'aria-hidden': 'true', 'data-shown': '' }, shown.value), h('span', { 'data-exact': '' }, props.value)]);
    },
});

function reducedMotion(matches: boolean): void {
    window.matchMedia = ((query: string) => ({ matches: matches && query.includes('reduce'), media: query, addEventListener: () => undefined, removeEventListener: () => undefined })) as unknown as typeof window.matchMedia;
}

describe('immersive/countUp: which texts are counted', () => {
    it('counts one whole number and keeps the way it was written', () => {
        const parts = countable('€ 1.284 per jaar');

        expect(parts).toMatchObject({ target: 1284, separator: '.', before: '€ ', after: ' per jaar' });
        expect(writeLike(parts!, 1284)).toBe('€ 1.284 per jaar');
        expect(writeLike(parts!, 617)).toBe('€ 617 per jaar');
        expect(writeLike(countable('12,345,678')!, 1234567)).toBe('1,234,567');
    });

    it('leaves decimals, ranges, zero and words alone', () => {
        expect(countable('€ 12,50')).toBeNull();
        expect(countable('4.5')).toBeNull();
        expect(countable('10 - 20')).toBeNull();
        expect(countable('0')).toBeNull();
        expect(countable('Fewer than ten')).toBeNull();
        expect(countable('—')).toBeNull();
    });
});

let visit = 0;

describe('immersive/countUp: the count', () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
        reducedMotion(false);
        // Each case is its own page visit.
        visit += 1;
        window.history.pushState({}, '', `/visit-${visit}`);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('starts at zero on the first frame, ends on the exact text, and keeps the exact value in the document throughout', async () => {
        const wrapper = mount(Figure, { props: { value: '1.284' } });

        expect(wrapper.get('[data-shown]').text()).toBe('0');
        expect(wrapper.get('[data-exact]').text()).toBe('1.284');

        vi.advanceTimersByTime(250);
        await wrapper.vm.$nextTick();
        const midway = Number(wrapper.get('[data-shown]').text().replace(/\D/g, ''));
        expect(midway).toBeGreaterThan(0);
        expect(midway).toBeLessThan(1284);
        expect(wrapper.get('[data-exact]').text()).toBe('1.284');

        vi.advanceTimersByTime(400);
        await wrapper.vm.$nextTick();
        expect(wrapper.get('[data-shown]').text()).toBe('1.284');
    });

    it('is over within 600 ms whatever duration is asked for', async () => {
        const wrapper = mount(Figure, { props: { value: '500', duration: 5000 } });

        vi.advanceTimersByTime(640);
        await wrapper.vm.$nextTick();
        expect(wrapper.get('[data-shown]').text()).toBe('500');
    });

    it('shows a later value at once: a reload or a filter never counts again', async () => {
        const wrapper = mount(Figure, { props: { value: '1.284' } });
        vi.advanceTimersByTime(700);

        await wrapper.setProps({ value: '2.000' });
        expect(wrapper.get('[data-shown]').text()).toBe('2.000');

        vi.advanceTimersByTime(100);
        await wrapper.vm.$nextTick();
        expect(wrapper.get('[data-shown]').text()).toBe('2.000');
    });

    it('a value that changes mid-count stops the count on the new value', async () => {
        const wrapper = mount(Figure, { props: { value: '1.284' } });
        vi.advanceTimersByTime(100);

        await wrapper.setProps({ value: '40' });
        vi.advanceTimersByTime(600);
        await wrapper.vm.$nextTick();
        expect(wrapper.get('[data-shown]').text()).toBe('40');
    });

    it('does not move for a reader who asked for less motion', () => {
        reducedMotion(true);

        expect(mount(Figure, { props: { value: '1.284' } }).get('[data-shown]').text()).toBe('1.284');
    });

    it('does not move for a text it cannot count', () => {
        expect(mount(Figure, { props: { value: '€ 12,50' } }).get('[data-shown]').text()).toBe('€ 12,50');
    });

    it('renders the final figure on the server and keeps it while that markup is hydrated', async () => {
        // A server has no window; jsdom does, so it is taken away for the render.
        vi.stubGlobal('window', undefined);
        const html = await renderToString(createSSRApp(Figure, { value: '1.284' }));
        vi.unstubAllGlobals();
        expect(html).toContain('>1.284</span><span data-exact');

        const host = document.createElement('div');
        host.innerHTML = html;
        const app = createSSRApp(Figure, { value: '1.284' });
        app.mount(host);

        expect(host.querySelector('[data-shown]')?.textContent).toBe('1.284');
        app.unmount();
    });

    it('does not count without the number from the host, or when the text reads as another number', () => {
        expect(mount(Figure, { props: { value: '1.284', bare: true } }).get('[data-shown]').text()).toBe('1.284');

        // A decimal with three fraction digits reads as a grouped whole number; the host's number settles it.
        expect(countable('0.125')?.target).toBe(125);
        expect(mount(Figure, { props: { value: '0.125', to: 0.125 } }).get('[data-shown]').text()).toBe('0.125');
        expect(mount(Figure, { props: { value: '0,125 %', to: 0.125 } }).get('[data-shown]').text()).toBe('0,125 %');
        expect(mount(Figure, { props: { value: '1.284', to: 1.284 } }).get('[data-shown]').text()).toBe('1.284');
        expect(mount(Figure, { props: { value: '1.284', to: 1284 } }).get('[data-shown]').text()).toBe('0');
    });

    it('counts once per page visit: a remount on the same pathname shows the figure at once', async () => {
        const first = mount(Figure, { props: { value: '1.284', name: 'Products' } });
        expect(first.get('[data-shown]').text()).toBe('0');
        vi.advanceTimersByTime(700);
        first.unmount();

        // A filter or another page of the list: same pathname, other query, the screen is mounted anew.
        window.history.pushState({}, '', `${window.location.pathname}?page=2`);
        expect(mount(Figure, { props: { value: '1.301', name: 'Products' } }).get('[data-shown]').text()).toBe('1.301');
        // Another figure on the same screen still has its own first show.
        expect(mount(Figure, { props: { value: '40', name: 'Shops' } }).get('[data-shown]').text()).toBe('0');

        // Leaving and coming back is a new visit.
        window.history.pushState({}, '', '/elsewhere');
        expect(firstShow('x', window.location.pathname)).toBe(true);
        window.history.pushState({}, '', `/visit-${visit}`);
        expect(mount(Figure, { props: { value: '1.284', name: 'Products' } }).get('[data-shown]').text()).toBe('0');
    });
});
