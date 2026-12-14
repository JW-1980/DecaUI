import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import SkeletWissel from '../src/componenten/SkeletWissel.vue';

const slots = { skelet: '<p role="status">Loading</p>', default: '<ul><li>Row</li></ul>' };

describe('immersive/SkeletWissel ("Skelet naar inhoud")', () => {
    it('shows only the skeleton while laden: the content is not in the document', () => {
        const wrapper = mount(SkeletWissel, { props: { laden: true }, slots });

        expect(wrapper.find('[role="status"]').exists()).toBe(true);
        expect(wrapper.find('ul').exists()).toBe(false);
    });

    it('shows the content in the same cell when loading ends, and the skeleton with its status region leaves', async () => {
        const wrapper = mount(SkeletWissel, { props: { laden: true }, slots });

        await wrapper.setProps({ laden: false });

        expect(wrapper.get('.im-skelet-wissel > .im-skelet-wissel__inhoud').get('li').text()).toBe('Row');
        expect(wrapper.find('[role="status"]').exists()).toBe(false);
    });

    it('content that is there from the start is shown without a skeleton', () => {
        const wrapper = mount(SkeletWissel, { props: { laden: false }, slots });

        expect(wrapper.find('[data-im-skelet]').exists()).toBe(false);
        expect(wrapper.find('ul').exists()).toBe(true);
    });

    it('fades the content in only when it replaces a skeleton that was shown (budget rule 5)', async () => {
        // There from the start (a server render, a block mounted again by a filter or a sort): no entrance.
        const meteen = mount(SkeletWissel, { props: { laden: false }, slots });
        expect(meteen.get('.im-skelet-wissel__inhoud').classes()).not.toContain('im-skelet-wissel__inhoud--na-skelet');

        // After a skeleton the reader saw: the content fades in, once.
        const geladen = mount(SkeletWissel, { props: { laden: true }, slots });
        await geladen.setProps({ laden: false });
        expect(geladen.get('.im-skelet-wissel__inhoud').classes()).toContain('im-skelet-wissel__inhoud--na-skelet');

        // Loading again later in the same block shows a skeleton again, so the content fades in again.
        await meteen.setProps({ laden: true });
        await meteen.setProps({ laden: false });
        expect(meteen.get('.im-skelet-wissel__inhoud').classes()).toContain('im-skelet-wissel__inhoud--na-skelet');
    });

    describe('remember-as: the height the content had last time is held open under the skeleton', () => {
        afterEach(() => {
            window.sessionStorage.clear();
            vi.restoreAllMocks();
        });

        it('reserves nothing on a first visit, stores the content height when it lands, and reserves it on the next load', async () => {
            vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ height: 312.4 } as DOMRect);
            const first = mount(SkeletWissel, { props: { laden: true, onthoudAls: 'report:7' }, slots, attachTo: document.body });
            expect(first.get('.im-skelet-wissel').attributes('style')).toBeUndefined();

            await first.setProps({ laden: false });
            await flushPromises();
            expect(JSON.parse(window.sessionStorage.getItem('im-skelet-wissel:report:7') ?? 'null')).toEqual({ hoogte: 312, breedte: window.innerWidth });
            first.unmount();

            const second = mount(SkeletWissel, { props: { laden: true, onthoudAls: 'report:7' }, slots });
            await flushPromises();
            expect(second.get('.im-skelet-wissel').attributes('style')).toContain('min-height: 312px');

            // The reservation is for the wait only: the content decides its own height once it is there.
            await second.setProps({ laden: false });
            expect(second.get('.im-skelet-wissel').attributes('style')).toBeUndefined();
        });

        it('does not reuse a height measured at another window width, or under another name', async () => {
            window.sessionStorage.setItem('im-skelet-wissel:report:7', JSON.stringify({ hoogte: 312, breedte: window.innerWidth + 200 }));
            const resized = mount(SkeletWissel, { props: { laden: true, onthoudAls: 'report:7' }, slots });
            const other = mount(SkeletWissel, { props: { laden: true, onthoudAls: 'report:8' }, slots });
            await flushPromises();

            expect(resized.get('.im-skelet-wissel').attributes('style')).toBeUndefined();
            expect(other.get('.im-skelet-wissel').attributes('style')).toBeUndefined();
        });

        it('carries on without a reservation when storage is closed or holds something else', async () => {
            window.sessionStorage.setItem('im-skelet-wissel:report:7', 'not json');
            const broken = mount(SkeletWissel, { props: { laden: true, onthoudAls: 'report:7' }, slots });
            await flushPromises();
            expect(broken.get('.im-skelet-wissel').attributes('style')).toBeUndefined();

            vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
                throw new Error('closed');
            });
            vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ height: 100 } as DOMRect);
            await broken.setProps({ laden: false });
            await flushPromises();
            expect(broken.find('ul').exists()).toBe(true);
        });

        it('stores nothing without a name', async () => {
            vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ height: 100 } as DOMRect);
            const wrapper = mount(SkeletWissel, { props: { laden: true }, slots });
            await wrapper.setProps({ laden: false });
            await flushPromises();

            expect(window.sessionStorage.length).toBe(0);
        });
    });
});
