import { afterEach, describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import Paginering from '../src/componenten/Paginering.vue';

enableAutoUnmount(afterEach);

const links = [
    { url: null, label: '&laquo; Previous', active: false },
    { url: '/p?page=1', label: '1', active: true },
    { url: '/p?page=2', label: '2', active: false },
    { url: null, label: '...', active: false },
    { url: '/p?page=9', label: '9', active: false },
    { url: '/p?page=2', label: 'Next &raquo;', active: false },
];

describe('Paginering ("Verschuivende pil")', () => {
    it('names every control in words and marks the current page', () => {
        const wrapper = mount(Paginering, { props: { links } });

        expect(wrapper.get('nav').attributes('aria-label')).toBe('Paginering');
        const pagina = wrapper.get('[aria-current="page"]');
        expect(pagina.attributes('aria-label')).toBe('Pagina 1');
        expect(pagina.attributes('href')).toBe('/p?page=1');
        expect(wrapper.findAll('a').at(-1)?.attributes('aria-label')).toBe('Volgende pagina');
    });

    it('marks a step that cannot be taken as a disabled link, and a gap as plain text', () => {
        const wrapper = mount(Paginering, { props: { links } });
        const uit = wrapper.get('.im-pagina--uit');

        expect(uit.element.tagName).toBe('SPAN');
        expect(uit.attributes('role')).toBe('link');
        expect(uit.attributes('aria-disabled')).toBe('true');
        expect(uit.attributes('aria-label')).toBe('Vorige pagina');
        expect(wrapper.get('.im-pagina--weglating').attributes('role')).toBeUndefined();
    });

    it('puts no HTML from the payload on the page: labels are text', () => {
        const wrapper = mount(Paginering, {
            props: { links: [links[0], { url: '/x', label: '<img src=x onerror="alert(1)">', active: true }, links[2], links[5]] },
        });

        expect(wrapper.find('img').exists()).toBe(false);
        expect(wrapper.html()).toContain('&lt;img');
        expect(wrapper.html()).not.toContain('&amp;laquo;');
    });

    it('renders the page links with the host\'s component and its extra props', () => {
        const Link = defineComponent({
            props: { href: { type: String, default: null }, preserveScroll: { type: Boolean, default: false } },
            setup(props, { slots }) {
                return () => h('a', { href: props.href, 'data-behoud': String(props.preserveScroll) }, slots.default?.());
            },
        });
        const wrapper = mount(Paginering, { props: { links, as: Link, linkAttributen: { preserveScroll: true } } });

        expect(wrapper.get('[aria-current="page"]').attributes('data-behoud')).toBe('true');
    });

    it('shows no strip for a single page, but still the summary, as a live region', () => {
        const wrapper = mount(Paginering, { props: { links: links.slice(0, 3), samenvatting: '1 tot 3 van 3' } });

        expect(wrapper.find('nav').exists()).toBe(false);
        expect(wrapper.get('p').attributes('aria-live')).toBe('polite');
        expect(wrapper.get('p').text()).toBe('1 tot 3 van 3');
    });

    it('keeps one summary live region in the page, empty from the start, and never mounts it again', async () => {
        const wrapper = mount(Paginering, { props: { links } });
        const regio = wrapper.get('[aria-live="polite"]').element;
        expect(regio.textContent).toBe('');

        await wrapper.setProps({ samenvatting: '11 tot 20 van 42' });
        expect(wrapper.get('[aria-live="polite"]').element).toBe(regio);
        expect(regio.textContent).toBe('11 tot 20 van 42');

        // Fewer pages: the strip goes, the region stays the same element.
        await wrapper.setProps({ links: links.slice(0, 3), samenvatting: '1 tot 3 van 3' });
        expect(wrapper.find('nav').exists()).toBe(false);
        expect(wrapper.get('[aria-live="polite"]').element).toBe(regio);
        expect(regio.textContent).toBe('1 tot 3 van 3');
    });

    it('takes the host\'s own words for the steps and the landmark', () => {
        const wrapper = mount(Paginering, { props: { links, label: 'Resultaten', vorigeLabel: 'Previous page', volgendeLabel: 'Next page' } });

        expect(wrapper.get('nav').attributes('aria-label')).toBe('Resultaten');
        expect(wrapper.get('.im-pagina--uit').attributes('aria-label')).toBe('Previous page');
    });
});
