import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, enableAutoUnmount, mount } from '@vue/test-utils';
import Dialoog from '../src/componenten/Dialoog.vue';

const echteOvergang = { global: { stubs: { transition: false } } };

enableAutoUnmount(afterEach);

afterEach(() => {
    document.body.innerHTML = '';
    document.body.style.overflow = '';
});

describe('Dialoog ("Schalen vanuit de knop")', () => {
    it('opens the native dialog modally and renders its content only while open', async () => {
        const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal');
        const wrapper = mount(Dialoog, { props: { open: false, ariaLabel: 'Bevestigen' }, slots: { default: '<p>Inhoud</p>' }, attachTo: document.body, ...echteOvergang });
        expect(wrapper.find('p').exists()).toBe(false);

        await wrapper.setProps({ open: true });
        await flushPromises();

        expect(showModal).toHaveBeenCalledTimes(1);
        expect(wrapper.get('p').text()).toBe('Inhoud');
        expect(wrapper.get('dialog').attributes('aria-modal')).toBe('true');
    });

    it('closes the native dialog only after the leave transition, and then says it is closed', async () => {
        const close = vi.spyOn(HTMLDialogElement.prototype, 'close');
        const wrapper = mount(Dialoog, { props: { open: true, ariaLabel: 'Bevestigen' }, slots: { default: '<p>Inhoud</p>' }, attachTo: document.body, ...echteOvergang });

        await wrapper.setProps({ open: false });
        expect(wrapper.emitted('gesloten')).toBeUndefined();

        // jsdom computes no transition duration: Vue ends the leave on the next frames.
        await new Promise((klaar) => setTimeout(klaar, 50));
        await flushPromises();

        expect(close).toHaveBeenCalled();
        expect(wrapper.emitted('gesloten')).toHaveLength(1);
        expect(wrapper.find('p').exists()).toBe(false);
    });

    it('turns Escape (the cancel event) into a request to close, and keeps itself open meanwhile', async () => {
        const wrapper = mount(Dialoog, { props: { open: true, ariaLabel: 'Bevestigen' }, attachTo: document.body });
        const annuleren = new Event('cancel', { cancelable: true });

        wrapper.get('dialog').element.dispatchEvent(annuleren);

        expect(annuleren.defaultPrevented).toBe(true);
        expect(wrapper.emitted('sluit')).toHaveLength(1);
    });

    it('has no close button and ignores Escape and the veil when it may not be closed', async () => {
        const wrapper = mount(Dialoog, { props: { open: true, sluitbaar: false, ariaLabel: 'Kies' }, attachTo: document.body });

        expect(wrapper.find('.im-venster-sluit').exists()).toBe(false);
        wrapper.get('dialog').element.dispatchEvent(new Event('cancel', { cancelable: true }));
        await wrapper.get('[data-im-sluier]').trigger('click');

        expect(wrapper.emitted('sluit')).toBeUndefined();
    });

    it('asks to close from its close button and from the veil', async () => {
        const wrapper = mount(Dialoog, { props: { open: true, ariaLabel: 'Bevestigen' }, attachTo: document.body });

        await wrapper.get('.im-venster-sluit').trigger('click');
        await wrapper.get('[data-im-sluier]').trigger('click');

        expect(wrapper.emitted('sluit')).toHaveLength(2);
    });

    it('names itself by its heading when both names are given, and names the close button in Dutch by default', () => {
        const wrapper = mount(Dialoog, { props: { open: true, ariaLabelledby: 'kop', ariaLabel: 'Andere naam' }, attachTo: document.body });

        expect(wrapper.get('dialog').attributes('aria-labelledby')).toBe('kop');
        expect(wrapper.get('dialog').attributes('aria-label')).toBeUndefined();
        expect(wrapper.get('.im-venster-sluit').attributes('aria-label')).toBe('Venster sluiten');
    });

    it('warns the developer about a dialog without a name instead of inventing one', async () => {
        const waarschuwing = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        const wrapper = mount(Dialoog, { props: { open: false }, attachTo: document.body });

        await wrapper.setProps({ open: true });

        expect(waarschuwing).toHaveBeenCalledWith(expect.stringContaining('toegankelijke naam'));
        expect(wrapper.get('dialog').attributes('aria-label')).toBeUndefined();
    });

    it('locks the page scroll while open and gives back the value the page had', async () => {
        document.body.style.overflow = 'scroll';
        const wrapper = mount(Dialoog, { props: { open: false, ariaLabel: 'Bevestigen' }, attachTo: document.body });

        await wrapper.setProps({ open: true });
        expect(document.body.style.overflow).toBe('hidden');

        await wrapper.setProps({ open: false });
        expect(document.body.style.overflow).toBe('scroll');
    });

    it('lets go of the opener listeners when it unmounts', () => {
        const verwijderd: string[] = [];
        const origineel = document.removeEventListener.bind(document);
        vi.spyOn(document, 'removeEventListener').mockImplementation((type: string, ...rest: unknown[]) => {
            verwijderd.push(type);
            (origineel as (...args: unknown[]) => void)(type, ...rest);
        });

        const wrapper = mount(Dialoog, { props: { open: false, ariaLabel: 'Bevestigen' }, attachTo: document.body });
        wrapper.unmount();

        expect(verwijderd).toEqual(expect.arrayContaining(['pointerdown', 'keydown']));
    });

    it('grows out of the control the reader pressed', async () => {
        const knop = document.createElement('button');
        knop.getBoundingClientRect = () => ({ left: 100, top: 100, width: 40, height: 40, right: 140, bottom: 140, x: 100, y: 100, toJSON: () => ({}) });
        document.body.append(knop);
        const wrapper = mount(Dialoog, { props: { open: false, ariaLabel: 'Bevestigen' }, attachTo: document.body });
        const venster = wrapper.get('.im-venster').element as HTMLElement;
        venster.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 300, right: 400, bottom: 300, x: 0, y: 0, toJSON: () => ({}) });
        Object.defineProperty(venster, 'offsetWidth', { value: 400 });
        Object.defineProperty(venster, 'offsetHeight', { value: 300 });

        knop.dispatchEvent(new Event('pointerdown', { bubbles: true }));
        await wrapper.setProps({ open: true });
        await flushPromises();

        expect(venster.style.transformOrigin).toBe('120px 120px');
    });

    describe('a native close the component did not start (F1)', () => {
        it('opens itself again when it may not be closed: no second Escape gets past it', async () => {
            const wrapper = mount(Dialoog, { props: { open: true, sluitbaar: false, ariaLabel: 'Kies' }, slots: { default: '<button>Ja</button>' }, attachTo: document.body });
            const dialoog = wrapper.get('dialog').element as HTMLDialogElement;

            // The browser closes it without a cancel event the page could refuse.
            dialoog.close();
            dialoog.dispatchEvent(new Event('close'));
            await flushPromises();

            expect(dialoog.open).toBe(true);
            expect(document.body.style.overflow).toBe('hidden');
            expect(wrapper.emitted('sluit')).toBeUndefined();
        });

        it('asks the caller to close, and closes properly when the caller agrees', async () => {
            const wrapper = mount(Dialoog, { props: { open: true, ariaLabel: 'Bevestigen' }, attachTo: document.body, ...echteOvergang });
            const dialoog = wrapper.get('dialog').element as HTMLDialogElement;

            dialoog.close();
            dialoog.dispatchEvent(new Event('close'));
            expect(wrapper.emitted('sluit')).toHaveLength(1);
            await wrapper.setProps({ open: false });
            await new Promise((klaar) => setTimeout(klaar, 50));
            await flushPromises();

            expect(document.body.style.overflow).toBe('');
            expect(wrapper.emitted('gesloten')).toHaveLength(1);
        });

        it('lets go of the page and its content when the caller does not respond', async () => {
            document.body.style.overflow = 'scroll';
            const wrapper = mount(Dialoog, { props: { open: true, ariaLabel: 'Bevestigen' }, slots: { default: '<p>Inhoud</p>' }, attachTo: document.body });
            const dialoog = wrapper.get('dialog').element as HTMLDialogElement;

            dialoog.close();
            dialoog.dispatchEvent(new Event('close'));
            await flushPromises();

            expect(wrapper.emitted('sluit')).toHaveLength(1);
            expect(document.body.style.overflow).toBe('scroll');
            expect(wrapper.find('p').exists()).toBe(false);
            expect(wrapper.emitted('gesloten')).toHaveLength(1);
        });

        it('ignores the close it started itself after the leave transition', async () => {
            const wrapper = mount(Dialoog, { props: { open: true, ariaLabel: 'Bevestigen' }, attachTo: document.body, ...echteOvergang });
            const dialoog = wrapper.get('dialog').element as HTMLDialogElement;

            await wrapper.setProps({ open: false });
            await new Promise((klaar) => setTimeout(klaar, 50));
            await flushPromises();
            dialoog.dispatchEvent(new Event('close'));
            await flushPromises();

            expect(wrapper.emitted('sluit')).toBeUndefined();
            expect(wrapper.emitted('gesloten')).toHaveLength(1);
        });
    });

    describe('first focus (F2)', () => {
        it('opens the native dialog after its content rendered and focuses the slot\'s autofocus element', async () => {
            const wrapper = mount(Dialoog, {
                props: { open: false, ariaLabel: 'Verwijderen' },
                slots: { default: '<button data-weg>Verwijderen</button><button data-veilig autofocus>Annuleren</button>' },
                attachTo: document.body,
            });

            await wrapper.setProps({ open: true });
            await flushPromises();

            expect(document.activeElement).toBe(wrapper.get('[data-veilig]').element);
        });

        it('focuses the first focusable content, not the close button, when nothing has autofocus', async () => {
            const wrapper = mount(Dialoog, { props: { open: false, ariaLabel: 'Kies' }, slots: { default: '<p>Tekst</p><button data-eerste>Annuleren</button><button>Doorgaan</button>' }, attachTo: document.body });

            await wrapper.setProps({ open: true });
            await flushPromises();

            expect(document.activeElement).toBe(wrapper.get('[data-eerste]').element);
        });

        it('falls back to the close button, and without one to the dialog', async () => {
            const metKnop = mount(Dialoog, { props: { open: false, ariaLabel: 'Info' }, slots: { default: '<p>Alleen tekst</p>' }, attachTo: document.body });
            await metKnop.setProps({ open: true });
            await flushPromises();
            expect(document.activeElement).toBe(metKnop.get('.im-venster-sluit').element);
            metKnop.unmount();

            const zonderKnop = mount(Dialoog, { props: { open: true, sluitbaar: false, ariaLabel: 'Bezig' }, slots: { default: '<p>Even geduld</p>' }, attachTo: document.body });
            await flushPromises();
            expect(document.activeElement).toBe(zonderKnop.get('dialog').element);
        });
    });

    it('counts the scroll lock over nested dialogs, so any closing order gives back the page\'s own value', async () => {
        document.body.style.overflow = 'scroll';
        const buiten = mount(Dialoog, { props: { open: true, ariaLabel: 'Buiten' }, attachTo: document.body });
        const binnen = mount(Dialoog, { props: { open: true, ariaLabel: 'Binnen' }, attachTo: document.body });
        expect(document.body.style.overflow).toBe('hidden');

        // The outer one closes first: the inner one still holds the page.
        await buiten.setProps({ open: false });
        expect(document.body.style.overflow).toBe('hidden');
        await binnen.setProps({ open: false });
        expect(document.body.style.overflow).toBe('scroll');
    });
});
