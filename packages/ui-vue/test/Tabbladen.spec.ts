import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { defineComponent, h, nextTick } from 'vue';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import Tabbladen from '../src/componenten/Tabbladen.vue';

enableAutoUnmount(afterEach);

const items = [
    { label: 'Overzicht', href: '/a' },
    { label: 'Facturen', href: '/b' },
    { label: 'Instellingen', href: '/c' },
];

let origineel: typeof HTMLElement.prototype.getBoundingClientRect;

/** jsdom lays nothing out: the strip is 500 wide at (0, 0), tab `i` starts at 120·i and is 100 wide. */
beforeEach(() => {
    origineel = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = function (this: HTMLElement) {
        const strook = this.closest('nav');
        const vak = (left: number, width: number) => ({ left, top: 0, width, height: 44, right: left + width, bottom: 44, x: left, y: 0, toJSON: () => ({}) });
        if (strook === null || this === strook) {
            return vak(0, 500);
        }
        const index = Array.from(strook.querySelectorAll('.im-tab')).indexOf(this);

        return vak(index * 120, 100);
    };
});

afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = origineel;
    document.body.innerHTML = '';
});

describe('Tabbladen ("Glijdende onderstreping")', () => {
    it('marks only the current tab, with plain links by default', () => {
        const wrapper = mount(Tabbladen, { props: { items, actiefHref: '/b', label: 'Onderdelen' } });
        const links = wrapper.findAll('a.im-tab');

        expect(wrapper.get('nav').attributes('aria-label')).toBe('Onderdelen');
        expect(links.map((link) => link.attributes('href'))).toEqual(['/a', '/b', '/c']);
        expect(links.map((link) => link.attributes('aria-current'))).toEqual([undefined, 'page', undefined]);
    });

    it('renders every tab with the host\'s own link component, the address in the prop it names', () => {
        const RouterLink = defineComponent({
            props: { to: { type: String, required: true }, vervang: { type: Boolean, default: false } },
            setup(props, { slots }) {
                return () => h('a', { href: `#${props.to}`, 'data-vervang': String(props.vervang) }, slots.default?.());
            },
        });
        const wrapper = mount(Tabbladen, {
            props: { items: [{ label: 'Een', href: '/een', attributen: { vervang: true } }], actiefHref: '/een', label: 'x', as: RouterLink, adresProp: 'to' },
        });

        const link = wrapper.get('a');
        expect(link.attributes('href')).toBe('#/een');
        expect(link.attributes('data-vervang')).toBe('true');
        expect(link.attributes('aria-current')).toBe('page');
        expect(link.classes()).toContain('im-tab');
    });

    it('wraps consecutive tabs of one group in a named group', () => {
        const wrapper = mount(Tabbladen, {
            props: {
                items: [
                    { label: 'A', href: '/a', groep: 'Merk' },
                    { label: 'B', href: '/b', groep: 'Merk' },
                    { label: 'C', href: '/c', groep: 'Winkel' },
                ],
                actiefHref: '/a',
                label: 'x',
            },
        });
        const groepen = wrapper.findAll('[role="group"]');

        expect(groepen).toHaveLength(2);
        expect(groepen[0].findAll('.im-tab')).toHaveLength(2);
        const naamId = groepen[1].attributes('aria-labelledby') ?? '';
        expect(wrapper.get(`[id="${naamId}"]`).text()).toBe('Winkel');
    });

    it('lays one bar under the current tab once measured, and only then hides the tab\'s own underline', async () => {
        const wrapper = mount(Tabbladen, { props: { items, actiefHref: '/b', label: 'x' }, attachTo: document.body });
        await nextTick();

        expect(wrapper.get('nav').attributes('data-im-streep')).toBe('');
        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(120px, 44px) scaleX(100)');
        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('glides after the reader chose a tab, and is only placed when the change came from elsewhere', async () => {
        const wrapper = mount(Tabbladen, { props: { items, actiefHref: '/a', label: 'x' }, attachTo: document.body });
        await nextTick();

        await wrapper.findAll('a')[2].trigger('click');
        await wrapper.setProps({ actiefHref: '/c' });
        await flushPromises();
        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(240px, 44px)');
        expect(wrapper.get('.im-streep').classes()).toContain('im-streep--glijdt');

        await wrapper.get('.im-streep').trigger('transitionend');
        await wrapper.setProps({ actiefHref: '/b' });
        await flushPromises();
        expect(wrapper.get('.im-streep').attributes('style')).toContain('translate(120px, 44px)');
        expect(wrapper.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('carries the bar over to the next page of the same strip, and only of the same strip (memoryKey)', async () => {
        // Page one: the reader chooses the third tab, and the link takes them to a new page (this strip unmounts).
        const eerste = mount(Tabbladen, { props: { items, actiefHref: '/a', label: 'x' }, attachTo: document.body });
        await nextTick();
        await eerste.findAll('a')[2].trigger('click');
        eerste.unmount();

        // Page two, the same strip: the bar starts where it stood and glides to the new tab.
        const tweede = mount(Tabbladen, { props: { items, actiefHref: '/c', label: 'x' }, attachTo: document.body });
        await nextTick();
        expect(tweede.get('.im-streep').attributes('style')).toContain('translate(0px, 44px)');
        await new Promise((klaar) => requestAnimationFrame(() => klaar(undefined)));
        await nextTick();
        expect(tweede.get('.im-streep').attributes('style')).toContain('translate(240px, 44px)');
        expect(tweede.get('.im-streep').classes()).toContain('im-streep--glijdt');
        tweede.unmount();

        // Another strip (other tabs) inherits nothing: it is placed at its tab without movement.
        const opnieuw = mount(Tabbladen, { props: { items, actiefHref: '/a', label: 'x' }, attachTo: document.body });
        await nextTick();
        await opnieuw.findAll('a')[1].trigger('click');
        opnieuw.unmount();
        const ander = mount(Tabbladen, { props: { items: items.slice(0, 2), actiefHref: '/b', label: 'x' }, attachTo: document.body });
        await nextTick();
        expect(ander.get('.im-streep').attributes('style')).toContain('translate(120px, 44px)');
        expect(ander.get('.im-streep').classes()).not.toContain('im-streep--glijdt');
    });

    it('server-renders the current tab\'s own mark without a bar', async () => {
        const { renderToString } = await import('vue/server-renderer');
        const { createSSRApp } = await import('vue');
        const html = await renderToString(createSSRApp(Tabbladen, { items, actiefHref: '/b', label: 'x' }));

        expect(html).toContain('aria-current="page"');
        expect(html).not.toContain('im-streep');
        expect(html).not.toContain('data-im-streep');
    });
});
