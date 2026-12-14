import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSSRApp, defineComponent, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import Dialoog from '../src/componenten/Dialoog.vue';
import Kerncijfer from '../src/componenten/Kerncijfer.vue';
import Kopieerknop from '../src/componenten/Kopieerknop.vue';
import Teller from '../src/componenten/Teller.vue';
import { immersiefTeksten, provideTeksten, standaardTeksten, vulIn } from '../src/teksten';

enableAutoUnmount(afterEach);

function klembord(writeText: ((tekst: string) => Promise<void>) | undefined): void {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: writeText === undefined ? undefined : { writeText } });
}

afterEach(() => {
    Reflect.deleteProperty(navigator, 'clipboard');
    document.body.innerHTML = '';
});

describe('Kopieerknop ("Vinkje tekenen")', () => {
    it('has its status region in the page before anything is copied', () => {
        const status = mount(Kopieerknop, { props: { tekst: 'NL00BANK0123456789' } }).get('[role="status"]');

        expect(status.attributes('aria-live')).toBe('polite');
        expect(status.text()).toBe('');
    });

    it('copies the text, draws the tick and says so in the same region', async () => {
        const schrijf = vi.fn(async () => undefined);
        klembord(schrijf);
        const wrapper = mount(Kopieerknop, { props: { tekst: 'NL00BANK0123456789' } });
        const status = wrapper.get('[role="status"]').element;

        await wrapper.get('button').trigger('click');
        await flushPromises();

        expect(schrijf).toHaveBeenCalledWith('NL00BANK0123456789');
        expect(wrapper.find('[data-im-vinkje]').exists()).toBe(true);
        expect(wrapper.get('[role="status"]').element).toBe(status);
        expect(status.textContent).toBe('Gekopieerd');
        expect(wrapper.emitted('gekopieerd')).toHaveLength(1);
    });

    it('starts a second press from rest, so the tick draws again and the region announces again', async () => {
        klembord(vi.fn(async () => undefined));
        const wrapper = mount(Kopieerknop, { props: { tekst: 'NL00BANK0123456789' } });
        const status = wrapper.get('[role="status"]').element;
        const teksten: string[] = [];
        const waarnemer = new MutationObserver(() => teksten.push(status.textContent ?? ''));
        waarnemer.observe(status, { childList: true, characterData: true, subtree: true });

        await wrapper.get('button').trigger('click');
        await flushPromises();
        const eersteVinkje = wrapper.get('[data-im-vinkje]').element;

        await wrapper.get('button').trigger('click');
        await flushPromises();
        await Promise.resolve();
        waarnemer.disconnect();

        // The same words twice need a change in between, or a screen reader stays silent the second time.
        expect(teksten.filter((tekst) => tekst !== '').length).toBeGreaterThanOrEqual(2);
        expect(teksten.lastIndexOf('')).toBeGreaterThan(teksten.indexOf('Gekopieerd'));
        expect(status.textContent).toBe('Gekopieerd');
        // A new tick element: the drawing animation runs again.
        expect(wrapper.get('[data-im-vinkje]').element).not.toBe(eersteVinkje);
        expect(wrapper.emitted('gekopieerd')).toHaveLength(2);
    });

    it('offers the text selected in a field when the clipboard refuses', async () => {
        klembord(async () => {
            throw new Error('geweigerd');
        });
        const wrapper = mount(Kopieerknop, { props: { tekst: 'geheim-niet' }, attachTo: document.body });

        await wrapper.get('button').trigger('click');
        await flushPromises();

        const veld = wrapper.get('input').element as HTMLInputElement;
        expect(veld.value).toBe('geheim-niet');
        expect(veld.readOnly).toBe(true);
        expect(document.activeElement).toBe(veld);
        expect(wrapper.get('[role="status"]').text()).toBe(standaardTeksten.kopieerZelf);
        expect(wrapper.find('[data-im-vinkje]').exists()).toBe(false);
    });

    it('offers the field too when there is no clipboard, and says it failed when there is nothing to copy', async () => {
        klembord(undefined);
        const zonder = mount(Kopieerknop, { props: { tekst: 'x' } });
        await zonder.get('button').trigger('click');
        await flushPromises();
        expect(zonder.find('input').exists()).toBe(true);

        const leeg = mount(Kopieerknop, { props: { tekst: '' } });
        await leeg.get('button').trigger('click');
        await flushPromises();
        expect(leeg.get('[role="status"]').text()).toBe('Kopiëren mislukt');
        expect(leeg.find('input').exists()).toBe(false);
    });
});

describe('Kerncijfer ("Tegels die optillen", count-up opt-in)', () => {
    it('lifts only a tile that leads somewhere', () => {
        expect(mount(Kerncijfer, { props: { waarde: '12', label: 'Open facturen' } }).get('.im-cijfertegel').classes()).not.toContain('im-cijfertegel--klikbaar');

        const link = mount(Kerncijfer, { props: { waarde: '12', label: 'Open facturen', as: 'a' }, attrs: { href: '/facturen' } }).get('.im-cijfertegel');
        expect(link.element.tagName).toBe('A');
        expect(link.attributes('href')).toBe('/facturen');
        expect(link.classes()).toContain('im-cijfertegel--klikbaar');

        const knop = mount(Kerncijfer, { props: { waarde: '12', label: 'x', as: 'button' } }).get('button');
        expect(knop.attributes('type')).toBe('button');
    });

    it('server-renders the exact value without a count', async () => {
        // A server has no window; jsdom does, so it is taken away for the render.
        vi.stubGlobal('window', undefined);
        const html = await renderToString(createSSRApp(Kerncijfer, { waarde: '1.284', label: 'Boekingen', telTot: 1284 }));
        vi.unstubAllGlobals();

        expect(html).toContain('1.284');
        expect(html).not.toContain('im-tel');
    });

    it('counts with an aria-hidden figure while the exact value stays in the tile', () => {
        window.matchMedia = ((query: string) => ({ matches: false, media: query })) as unknown as typeof window.matchMedia;
        window.history.replaceState({}, '', `/kerncijfer-${Math.random()}`);
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 1);

        const wrapper = mount(Kerncijfer, { props: { waarde: '1.284', label: 'Boekingen', telTot: 1284 } });

        expect(wrapper.get('.im-tel__teller').attributes('aria-hidden')).toBe('true');
        expect(wrapper.get('.im-tel__teller').text()).toBe('0');
        expect(wrapper.get('.im-tel__waarde').text()).toBe('1.284');
    });

    it('speaks the value label instead of a symbol', () => {
        const wrapper = mount(Kerncijfer, { props: { waarde: '—', waardeLabel: 'Geen gegevens', label: 'Marge' } });

        expect(wrapper.get('.im-sr-only').text()).toBe('Geen gegevens');
        expect(wrapper.get('[aria-hidden="true"]').text()).toBe('—');
    });
});

describe('Teller', () => {
    it('is hidden from assistive technology and shows exactly its text', () => {
        const wrapper = mount(Teller, { props: { tekst: '9+', plaats: 'buiten' } });

        expect(wrapper.get('.im-telbadge').attributes('aria-hidden')).toBe('true');
        expect(wrapper.get('.im-telbadge').classes()).toContain('im-telbadge--buiten');
        expect(wrapper.text()).toBe('9+');
    });
});

describe('teksten', () => {
    it('are Dutch by default and filled in by name', () => {
        expect(standaardTeksten.sluiten).toBe('Venster sluiten');
        expect(vulIn('Stap {stap} van {totaal}', { stap: 2, totaal: 5 })).toBe('Stap 2 van 5');
        expect(vulIn('{onbekend}', {})).toBe('{onbekend}');
    });

    it('can be replaced for the whole application, and a prop wins over that', () => {
        const app = mount(Dialoog, { props: { open: true, ariaLabel: 'x' }, global: { plugins: [[immersiefTeksten, { sluiten: 'Close dialog' }]] } });
        expect(app.get('.im-venster-sluit').attributes('aria-label')).toBe('Close dialog');

        const prop = mount(Dialoog, { props: { open: true, ariaLabel: 'x', sluitLabel: 'Sluit' }, global: { plugins: [[immersiefTeksten, { sluiten: 'Close dialog' }]] } });
        expect(prop.get('.im-venster-sluit').attributes('aria-label')).toBe('Sluit');
    });

    it('can be replaced for a part of the tree, keeping the keys it does not name', () => {
        const Ouder = defineComponent({
            setup() {
                provideTeksten({ sluiten: 'Schließen' });

                return () => h(Dialoog, { open: true, ariaLabel: 'x' });
            },
        });
        const wrapper = mount(Ouder);

        expect(wrapper.get('.im-venster-sluit').attributes('aria-label')).toBe('Schließen');
    });
});
