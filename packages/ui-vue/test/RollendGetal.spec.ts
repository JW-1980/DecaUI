import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import RollendGetal from '../src/componenten/RollendGetal.vue';

describe('immersive/RollendGetal ("Rollend getal")', () => {
    it('renders exactly the text it was given', () => {
        expect(mount(RollendGetal, { props: { tekst: '9+' } }).text()).toBe('9+');
    });

    it('rolls up when the number rises and down when it falls', async () => {
        const wrapper = mount(RollendGetal, { props: { tekst: '3' } });

        await wrapper.setProps({ tekst: '4' });
        expect(wrapper.get('.im-rol').attributes('data-im-richting')).toBe('omhoog');
        expect(wrapper.text()).toBe('4');

        await wrapper.setProps({ tekst: '2' });
        expect(wrapper.get('.im-rol').attributes('data-im-richting')).toBe('omlaag');
        expect(wrapper.text()).toBe('2');
    });

    it('treats a capped text as above its figure', async () => {
        const wrapper = mount(RollendGetal, { props: { tekst: '9' } });

        await wrapper.setProps({ tekst: '9+' });
        expect(wrapper.get('.im-rol').attributes('data-im-richting')).toBe('omhoog');

        await wrapper.setProps({ tekst: '9' });
        expect(wrapper.get('.im-rol').attributes('data-im-richting')).toBe('omlaag');
    });

    it('swaps the figure through a keyed span, so the old one can leave while the new one arrives', async () => {
        const wrapper = mount(RollendGetal, { props: { tekst: '1' }, global: { stubs: { transition: false } } });
        const first = wrapper.get('.im-rol > span').element;

        await wrapper.setProps({ tekst: '2' });

        const spans = wrapper.findAll('.im-rol > span');
        expect(spans.some((span) => span.element !== first && span.text() === '2')).toBe(true);
    });
});
