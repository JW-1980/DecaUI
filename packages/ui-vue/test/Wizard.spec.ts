import { afterEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import Wizard from '../src/componenten/Wizard.vue';

enableAutoUnmount(afterEach);

afterEach(() => {
    document.body.innerHTML = '';
});

const stappen = [
    { id: 'klant', titel: 'Klant' },
    { id: 'regels', titel: 'Regels', uitleg: 'Voeg de factuurregels toe.' },
    { id: 'controle', titel: 'Controle' },
];

function maak(props: Record<string, unknown> = {}) {
    return mount(Wizard, {
        props: { stappen, huidig: 'klant', naam: 'Nieuwe factuur', verzendLabel: 'Opslaan', ...props },
        slots: {
            'stap-klant': '<input data-veld="klant">',
            'stap-regels': '<input data-veld="regels" aria-invalid="true">',
            'stap-controle': '<p>Alles klopt</p>',
        },
        attachTo: document.body,
    });
}

describe('Wizard ("Panelen schuiven met de richting")', () => {
    it('says where the reader is in words: the eyebrow, the bar and a live region present from the start', () => {
        const wrapper = maak({ huidig: 'regels' });

        expect(wrapper.get('[data-im-wizard-stand]').text()).toBe('Stap 2 van 3');
        expect(wrapper.get('[role="progressbar"]').attributes('aria-valuetext')).toBe('Stap 2 van 3');
        expect(wrapper.get('[data-im-wizard-aankondiging]').attributes('aria-live')).toBe('polite');
        // Empty on load: a step restored with the page is not announced.
        expect(wrapper.get('[data-im-wizard-aankondiging]').text()).toBe('');
        expect(wrapper.get('[aria-current="step"]').text()).toContain('Regels');
        expect(wrapper.get('.im-wizard-uitleg').text()).toBe('Voeg de factuurregels toe.');
    });

    it('says in words which steps are completed and which have errors', () => {
        const wrapper = maak({ huidig: 'controle', voltooid: ['klant'], metFouten: ['regels'] });
        const items = wrapper.findAll('.im-wizard-stappen li');

        expect(items[0].text()).toContain('(afgerond)');
        expect(items[1].text()).toContain('(vraagt je aandacht)');
        expect(items[1].attributes('data-im-stap')).toBe('fout');
    });

    it('offers only the visitable steps as buttons, and asks the host to go there', async () => {
        const wrapper = maak({ huidig: 'regels', bezoekbaar: ['klant'] });
        const knoppen = wrapper.findAll('.im-wizard-stappen button');

        expect(knoppen).toHaveLength(1);
        await knoppen[0].trigger('click');
        expect(wrapper.emitted('ga-naar')).toEqual([['klant']]);
    });

    it('submits as the next step before the last, and as the send on the last', async () => {
        const wrapper = maak();
        await wrapper.get('form').trigger('submit');
        expect(wrapper.emitted('volgende')).toHaveLength(1);
        expect(wrapper.emitted('verzend')).toBeUndefined();

        await wrapper.setProps({ huidig: 'controle' });
        expect(wrapper.get('[data-im-wizard-hoofdknop]').text()).toBe('Opslaan');
        await wrapper.get('form').trigger('submit');
        expect(wrapper.emitted('verzend')).toHaveLength(1);
    });

    it('sends nothing while busy or while sending is switched off', async () => {
        const wrapper = maak({ huidig: 'controle', verzendenUit: true });
        await wrapper.get('form').trigger('submit');
        await wrapper.setProps({ verzendenUit: false, bezig: true });
        await wrapper.get('form').trigger('submit');

        expect(wrapper.emitted('verzend')).toBeUndefined();
        expect(wrapper.get('[data-im-wizard-hoofdknop]').attributes('aria-busy')).toBe('true');
    });

    it('names where back and next go, not only "Terug" and "Volgende"', () => {
        const wrapper = maak({ huidig: 'regels' });

        expect(wrapper.get('[data-im-wizard-terug]').text()).toContain(': Klant');
        expect(wrapper.get('[data-im-wizard-hoofdknop]').text()).toContain(': Controle');
    });

    it('slides the new panel in with the direction of the move; the first panel has none', async () => {
        const wrapper = maak({ huidig: 'regels' });
        expect(wrapper.get('.im-paneel').attributes('data-im-richting')).toBeUndefined();

        await wrapper.setProps({ huidig: 'controle' });
        expect(wrapper.get('.im-paneel').attributes('data-im-richting')).toBe('vooruit');

        await wrapper.setProps({ huidig: 'klant' });
        expect(wrapper.get('.im-paneel').attributes('data-im-richting')).toBe('terug');
    });

    it('moves focus to the new heading when the step changes while focus was inside', async () => {
        const wrapper = maak();
        (wrapper.get('[data-im-wizard-hoofdknop]').element as HTMLElement).focus();

        await wrapper.setProps({ huidig: 'regels' });
        await nextTick();

        expect(document.activeElement?.textContent?.trim()).toBe('Regels');
        expect(document.activeElement?.getAttribute('tabindex')).toBe('-1');
        // Announced once: the focused heading carries "Stap 2 van 3" as its description, the live region stays quiet.
        const beschrijving = document.getElementById(document.activeElement?.getAttribute('aria-describedby') ?? '');
        expect(beschrijving?.textContent).toBe('Stap 2 van 3');
        expect(wrapper.get('[data-im-wizard-aankondiging]').text()).toBe('');
    });

    it('does not pull focus when the step changes while focus is elsewhere', async () => {
        const buiten = document.createElement('button');
        document.body.append(buiten);
        buiten.focus();
        const wrapper = maak();

        await wrapper.setProps({ huidig: 'regels' });
        await nextTick();

        expect(document.activeElement).toBe(buiten);
        // Focus did not move, so the live region says where the reader is now.
        expect(wrapper.get('[data-im-wizard-aankondiging]').text()).toBe('Stap 2 van 3: Regels');
    });

    it('focuses the first invalid field when the host reports a refused step', async () => {
        const wrapper = maak({ huidig: 'regels' });

        await wrapper.setProps({ geblokkeerd: 1 });
        await nextTick();

        expect(document.activeElement?.getAttribute('data-veld')).toBe('regels');
    });
});
