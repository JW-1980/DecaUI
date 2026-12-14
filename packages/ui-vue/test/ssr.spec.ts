import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSSRApp, h, type Component } from 'vue';
import { renderToString } from 'vue/server-renderer';
import * as pakket from '../src/index';

/**
 * Every component renders on a server: no window, no document. A DOM read outside a mount hook would throw here.
 */
const gevallen: [string, Component, Record<string, unknown>][] = [
    ['Tabbladen', pakket.Tabbladen, { items: [{ label: 'A', href: '/a' }], actiefHref: '/a', label: 'x' }],
    ['Dialoog', pakket.Dialoog, { open: true, ariaLabel: 'x' }],
    ['Menu', pakket.Menu, {}],
    ['Wizard', pakket.Wizard, { stappen: [{ id: 'a', titel: 'A' }], huidig: 'a', naam: 'n', verzendLabel: 'v' }],
    ['Voortgangsbalk', pakket.Voortgangsbalk, { procent: 50, label: 'x' }],
    ['Selectievakje', pakket.Selectievakje, { modelValue: true }],
    ['Keuzerondje', pakket.Keuzerondje, { modelValue: 'a', value: 'a', tegel: 'A' }],
    ['Keuzetegels', pakket.Keuzetegels, { legenda: 'x' }],
    ['Schakelaar', pakket.Schakelaar, { modelValue: true, label: 'x' }],
    ['Paginering', pakket.Paginering, { links: [{ url: null, label: '<', active: false }, { url: '/1', label: '1', active: true }, { url: '/2', label: '2', active: false }, { url: '/2', label: '>', active: false }] }],
    ['Kopieerknop', pakket.Kopieerknop, { tekst: 'x' }],
    ['Kerncijfer', pakket.Kerncijfer, { waarde: '12', label: 'x', telTot: 12 }],
    ['RollendGetal', pakket.RollendGetal, { tekst: '3' }],
    ['Teller', pakket.Teller, { tekst: '3' }],
    ['SkeletWissel', pakket.SkeletWissel, { laden: true, onthoudAls: 'x' }],
];

afterEach(() => {
    vi.unstubAllGlobals();
});

describe('server render', () => {
    it.each(gevallen)('%s renders without window or document', async (_, component, props) => {
        vi.stubGlobal('window', undefined);
        vi.stubGlobal('document', undefined);
        const html = await renderToString(createSSRApp({ render: () => h(component, props) }));

        expect(html.length).toBeGreaterThan(10);
    });

    it('renders the same ids on the server as in the browser (useId), so hydration does not mismatch', async () => {
        const app = () => createSSRApp({ render: () => h(pakket.Schakelaar, { modelValue: true, label: 'x' }) });
        vi.stubGlobal('window', undefined);
        const eerste = await renderToString(app());
        const tweede = await renderToString(app());

        expect(eerste).toBe(tweede);
        expect(eerste).toMatch(/id="im-schakel-label-[^"]+"/);
    });
});
