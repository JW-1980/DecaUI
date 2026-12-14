import { afterEach, describe, expect, it } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import Menu from '../src/componenten/Menu.vue';

const slots = {
    knop: '<button type="button" data-knop>Account</button>',
    default: '<a href="#profiel" data-item>Profiel</a>',
};

enableAutoUnmount(afterEach);

afterEach(() => {
    document.body.innerHTML = '';
});

describe('Menu ("Ontvouwen vanuit de knop")', () => {
    it('puts the disclosure state on the slotted button itself', async () => {
        const wrapper = mount(Menu, { slots, attachTo: document.body });
        const knop = wrapper.get('[data-knop]');
        const paneel = wrapper.get('.im-menu-paneel');

        expect(knop.attributes('aria-expanded')).toBe('false');
        expect(knop.attributes('aria-controls')).toBe(paneel.attributes('id'));
        // A disclosure, not an ARIA menu: announcing a popup menu would promise arrow keys it does not have.
        expect(knop.attributes('aria-haspopup')).toBeUndefined();

        await knop.trigger('click');

        expect(knop.attributes('aria-expanded')).toBe('true');
        expect(wrapper.emitted('wissel')).toEqual([[true]]);
    });

    it('toggles once per activation: a key on the button does not toggle by itself', async () => {
        const wrapper = mount(Menu, { slots, attachTo: document.body });
        const knop = wrapper.get('[data-knop]');

        await knop.trigger('keydown', { key: 'Enter' });
        await knop.trigger('keydown', { key: ' ' });
        expect(knop.attributes('aria-expanded')).toBe('false');

        // The browser turns Enter on a native button into one click.
        await knop.trigger('click');
        expect(knop.attributes('aria-expanded')).toBe('true');
    });

    it('closes on Escape and gives focus back to the button', async () => {
        const wrapper = mount(Menu, { slots, attachTo: document.body });
        const knop = wrapper.get('[data-knop]');
        await knop.trigger('click');
        (wrapper.get('[data-item]').element as HTMLElement).focus();

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        await wrapper.vm.$nextTick();

        expect(knop.attributes('aria-expanded')).toBe('false');
        expect(document.activeElement).toBe(knop.element);
    });

    it('closes when an item or the screen behind is clicked', async () => {
        const wrapper = mount(Menu, { slots, attachTo: document.body });
        const knop = wrapper.get('[data-knop]');

        await knop.trigger('click');
        await wrapper.get('[data-item]').trigger('click');
        expect(knop.attributes('aria-expanded')).toBe('false');

        await knop.trigger('click');
        await wrapper.get('.im-menu-scherm').trigger('click');
        expect(knop.attributes('aria-expanded')).toBe('false');
    });

    it('unfolds from the corner on the side it is aligned to', () => {
        expect(mount(Menu, { slots }).get('.im-menu-paneel').classes()).toContain('im-menu-paneel--eind');
        expect(mount(Menu, { slots, props: { uitlijning: 'begin' } }).get('.im-menu-paneel').classes()).toContain('im-menu-paneel--begin');
    });
});
