import { afterEach, describe, expect, it } from 'vitest';
import { defineComponent, h, ref } from 'vue';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import Keuzerondje from '../src/componenten/Keuzerondje.vue';
import Keuzetegels from '../src/componenten/Keuzetegels.vue';
import Schakelaar from '../src/componenten/Schakelaar.vue';
import Selectievakje from '../src/componenten/Selectievakje.vue';
import Voortgangsbalk from '../src/componenten/Voortgangsbalk.vue';

enableAutoUnmount(afterEach);

describe('Selectievakje ("Tekenend vinkje")', () => {
    it('puts class and style on the wrapper, every other attribute on the native box', () => {
        const wrapper = mount(Selectievakje, { attrs: { class: 'ruimte', style: 'margin: 4px', id: 'akkoord', name: 'akkoord', 'aria-describedby': 'uitleg', 'data-test': 'x' } });
        const omhulsel = wrapper.get('.im-vink');
        const invoer = wrapper.get('input');

        expect(omhulsel.classes()).toContain('ruimte');
        expect(omhulsel.attributes('style')).toContain('margin: 4px');
        expect(invoer.attributes()).toMatchObject({ id: 'akkoord', name: 'akkoord', 'aria-describedby': 'uitleg', 'data-test': 'x', type: 'checkbox' });
        expect(invoer.attributes('class')).toBeUndefined();
        expect(wrapper.get('svg').attributes('aria-hidden')).toBe('true');
    });

    it('reports a single box as a boolean and a group as the array of chosen values', async () => {
        const Groep = defineComponent({
            setup() {
                const gekozen = ref<string[]>(['a']);

                return () => [
                    h(Selectievakje, { modelValue: gekozen.value, 'onUpdate:modelValue': (v: unknown) => (gekozen.value = v as string[]), value: 'a', 'data-v': 'a' }),
                    h(Selectievakje, { modelValue: gekozen.value, 'onUpdate:modelValue': (v: unknown) => (gekozen.value = v as string[]), value: 'b', 'data-v': 'b' }),
                    h('output', gekozen.value.join(',')),
                ];
            },
        });
        const groep = mount(Groep);
        await groep.get('[data-v="b"]').setValue(true);
        expect(groep.get('output').text()).toBe('a,b');
        await groep.get('[data-v="a"]').setValue(false);
        expect(groep.get('output').text()).toBe('b');

        const los = mount(Selectievakje, { props: { modelValue: false } });
        await los.get('input').setValue(true);
        expect(los.emitted('update:modelValue')).toEqual([[true]]);
    });

    it('shows a partly chosen state on the native box and lets a caller focus the box', () => {
        const wrapper = mount(Selectievakje, { props: { indeterminate: true }, attachTo: document.body });

        expect((wrapper.get('input').element as HTMLInputElement).indeterminate).toBe(true);
        (wrapper.vm as unknown as { focus: () => void }).focus();
        expect(document.activeElement).toBe(wrapper.get('input').element);
    });
});

describe('Keuzerondje and Keuzetegels ("Tegels met vinkpunt")', () => {
    it('reports its own value as the group value, before a caller\'s own change handler', async () => {
        const volgorde: string[] = [];
        const wrapper = mount(Keuzerondje, {
            props: { modelValue: 'a', value: 'b', 'onUpdate:modelValue': () => volgorde.push('model') },
            attrs: { onChange: () => volgorde.push('change'), name: 'soort', id: 'soort-b' },
        });

        expect((wrapper.get('input').element as HTMLInputElement).checked).toBe(false);
        await wrapper.get('input').trigger('change');

        expect(wrapper.emitted('update:modelValue')).toEqual([['b']]);
        expect(volgorde).toEqual(['model', 'change']);
        expect(wrapper.get('input').attributes()).toMatchObject({ name: 'soort', id: 'soort-b', type: 'radio' });
    });

    it('is chosen when the group value equals its own, compared as text for primitives', () => {
        expect((mount(Keuzerondje, { props: { modelValue: 2, value: '2' } }).get('input').element as HTMLInputElement).checked).toBe(true);
        expect((mount(Keuzerondje, { props: { modelValue: { a: 1 }, value: { a: 1 } } }).get('input').element as HTMLInputElement).checked).toBe(false);
    });

    it('makes the whole tile the radio\'s label, inside a named group', () => {
        const wrapper = mount(Keuzetegels, {
            props: { legenda: 'Btw-aangifte per' },
            slots: { default: () => [h(Keuzerondje, { tegel: 'Maand', tegelUitleg: 'Twaalf keer per jaar', value: 'maand', name: 'tijdvak' })] },
        });

        expect(wrapper.get('fieldset.im-tegels legend').text()).toBe('Btw-aangifte per');
        const tegel = wrapper.get('label.im-tegel');
        expect(tegel.find('input[type="radio"]').exists()).toBe(true);
        expect(tegel.text()).toContain('Maand');
        expect(tegel.text()).toContain('Twaalf keer per jaar');
    });
});

describe('Schakelaar ("Standtekst die meeschuift")', () => {
    it('is a switch whose state is aria-checked, with the state in words beside it hidden from assistive technology', () => {
        const wrapper = mount(Schakelaar, { props: { modelValue: true, label: 'Herinneringen' } });
        const knop = wrapper.get('[role="switch"]');

        expect(knop.attributes('aria-checked')).toBe('true');
        expect(wrapper.get(`[id="${knop.attributes('aria-labelledby')}"]`).text()).toBe('Herinneringen');
        const stand = wrapper.get('.im-stand');
        expect(stand.attributes('aria-hidden')).toBe('true');
        expect(stand.attributes('data-im-aan')).toBe('true');
        expect(stand.text()).toContain('Aan');
    });

    it('asks for the other state when pressed, and not when it is disabled', async () => {
        const wrapper = mount(Schakelaar, { props: { modelValue: false, label: 'x' } });
        await wrapper.get('[role="switch"]').trigger('click');
        expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);

        await wrapper.setProps({ uitgeschakeld: true });
        await wrapper.get('[role="switch"]').trigger('click');
        expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
    });

    it('puts class on the row and every other attribute on the switch', () => {
        const wrapper = mount(Schakelaar, { props: { modelValue: false, label: 'x' }, attrs: { class: 'rij', 'data-test': 'herinnering', 'aria-keyshortcuts': 'h' } });

        expect(wrapper.get('.im-schakel').classes()).toContain('rij');
        expect(wrapper.get('[role="switch"]').attributes()).toMatchObject({ 'data-test': 'herinnering', 'aria-keyshortcuts': 'h' });
    });

    it('sends its state with a form through a hidden field: on, off only with uitWaarde, nothing while disabled', async () => {
        const formulier = document.createElement('form');
        document.body.append(formulier);
        const wrapper = mount(Schakelaar, { props: { modelValue: true, label: 'Herinneringen', name: 'herinneringen' }, attachTo: formulier });
        const verstuurd = () => new FormData(formulier).getAll('herinneringen');

        expect(verstuurd()).toEqual(['1']);
        await wrapper.setProps({ modelValue: false });
        expect(verstuurd()).toEqual([]);
        await wrapper.setProps({ uitWaarde: '0' });
        expect(verstuurd()).toEqual(['0']);
        await wrapper.setProps({ modelValue: true, waarde: 'ja' });
        expect(verstuurd()).toEqual(['ja']);
        await wrapper.setProps({ uitgeschakeld: true });
        expect(verstuurd()).toEqual([]);
        // The switch itself is a button: it never sends a value of its own.
        expect(wrapper.get('[role="switch"]').attributes('name')).toBeUndefined();

        wrapper.unmount();
        formulier.remove();
    });

    it('switches from its visible label and puts focus on the switch, as a native control would', async () => {
        const wrapper = mount(Schakelaar, { props: { modelValue: false, label: 'Herinneringen' }, attachTo: document.body });

        await wrapper.get('.im-schakel-label').trigger('click');

        expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
        expect(document.activeElement).toBe(wrapper.get('[role="switch"]').element);

        await wrapper.setProps({ uitgeschakeld: true });
        await wrapper.get('.im-schakel-label').trigger('click');
        expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
        wrapper.unmount();
    });

    it('names itself with the label alone when the row is hidden, and describes itself in reading order', () => {
        const wrapper = mount(Schakelaar, { props: { modelValue: false, label: 'Meldingen', labelVerborgen: true, describedby: 'hulp', foutId: 'fout' } });
        const knop = wrapper.get('[role="switch"]');

        expect(knop.attributes('aria-label')).toBe('Meldingen');
        expect(knop.attributes('aria-describedby')).toBe('hulp fout');
        expect(wrapper.find('.im-stand').exists()).toBe(false);
    });
});

describe('Voortgangsbalk ("Aandacht bij bijna vol")', () => {
    it('clamps the value, never says NaN, and passes it to the fill', () => {
        const wrapper = mount(Voortgangsbalk, { props: { procent: 140, label: 'Opslag' } });
        expect(wrapper.get('[role="progressbar"]').attributes('aria-valuenow')).toBe('100');
        expect(wrapper.get('.im-vulling').attributes('style')).toContain('--im-waarde: 100%');

        const leeg = mount(Voortgangsbalk, { props: { procent: Number.NaN, label: 'Opslag' } });
        expect(leeg.get('[role="progressbar"]').attributes('aria-valuenow')).toBe('0');
    });

    it('warns in words and in tone only from the caller\'s threshold', async () => {
        const wrapper = mount(Voortgangsbalk, { props: { procent: 79, label: 'Opslag', waarschuwVanaf: 80 } });
        expect(wrapper.find('[data-im-waarschuwing]').exists()).toBe(false);

        await wrapper.setProps({ procent: 85 });
        expect(wrapper.get('.im-vulling').classes()).toContain('im-vulling--bijna-vol');
        expect(wrapper.get('[data-im-waarschuwing]').text()).toBe('Bijna aan de limiet');
        expect(wrapper.get('[role="progressbar"]').attributes('aria-valuetext')).toBe('85% · Bijna aan de limiet');

        await wrapper.setProps({ procent: 100 });
        expect(wrapper.get('[data-im-waarschuwing]').text()).toBe('Limiet bereikt');
    });

    it('never warns without a threshold', () => {
        expect(mount(Voortgangsbalk, { props: { procent: 100, label: 'Stap' } }).find('.im-vulling--bijna-vol').exists()).toBe(false);
    });

    it('lands extra attributes on the bar', () => {
        expect(mount(Voortgangsbalk, { props: { procent: 10, label: 'x' }, attrs: { 'data-test': 'balk' } }).get('[role="progressbar"]').attributes('data-test')).toBe('balk');
    });
});
