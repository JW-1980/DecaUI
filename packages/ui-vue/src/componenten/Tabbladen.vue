<script setup lang="ts">
/**
 * tabbladen + tabs · "Glijdende onderstreping" (catalogue standard). A strip of links between pages or views; the
 * current one carries `aria-current="page"` and one bar glides to the tab the reader chose (useSlidingIndicator).
 *
 * Render-agnostic: every tab is rendered with `as` (default a plain `<a>`), its address passed in the prop named by
 * `adresProp` (default `href`). A host passes its own link component, for example Inertia's `Link`
 * (`:as="Link"`) or vue-router's `RouterLink` (`:as="RouterLink" adres-prop="to"`); extra props per tab go in
 * `item.attributen`. The component imports no router.
 *
 * Ported from Nutricompare resources/js/Components/Tabs.vue (5c8c8e0b) without Inertia, without its `nc-*` classes
 * and with Dutch prop names. Groups (consecutive items with the same `groep`) are a labelled `role="group"` with a
 * small heading, as in the source. `scrollbaar` centres the current tab in a strip that scrolls sideways.
 * The bar glides only after the reader chose a tab in this strip; first placement, resize and a change the reader did
 * not make only place it. A server render and a page without script keep the current tab's own underline.
 */
import { computed, nextTick, onMounted, ref, useId, watch, type Component } from 'vue';
import { useSlidingIndicator } from '../immersief/slidingIndicator';

export interface Tabblad {
    label: string;
    href: string;
    /** Consecutive tabs with the same group are wrapped in a named group. */
    groep?: string;
    /** Extra props or attributes for this tab's link element. */
    attributen?: Record<string, unknown>;
}

const props = withDefaults(
    defineProps<{
        items: ReadonlyArray<Tabblad>;
        /** The `href` of the current tab. */
        actiefHref: string;
        /** Accessible name of the navigation landmark. Required: a page may have more than one strip. */
        label: string;
        /** The element or component every tab is rendered with. */
        as?: string | Component;
        /** The prop of `as` that takes the address. */
        adresProp?: string;
        /** For a strip with many tabs: one row that scrolls sideways, with the current tab brought into view. */
        scrollbaar?: boolean;
    }>(),
    { as: 'a', adresProp: 'href', scrollbaar: false },
);

const strook = ref<HTMLElement | null>(null);

/** Centre the current tab in the strip. Sets scrollLeft directly: no animation, and the page itself never scrolls. */
function toonActief(): void {
    const element = strook.value;
    const huidig = element?.querySelector<HTMLElement>('[aria-current]');
    if (!props.scrollbaar || !element || !huidig) {
        return;
    }

    // A right-to-left strip scrolls from 0 towards negative values.
    const midden = huidig.offsetLeft - (element.clientWidth - huidig.offsetWidth) / 2;
    element.scrollLeft = getComputedStyle(element).direction === 'rtl' ? Math.min(0, midden) : Math.max(0, midden);
}

const streep = useSlidingIndicator(strook, {
    activeSelector: '[aria-current]',
    itemSelector: '.im-tab',
    // The strip's own set of addresses names it across pages, in every language.
    memoryKey: () => `tabbladen:${props.items.map((item) => item.href).join('|')}`,
});

onMounted(toonActief);

watch(
    () => [props.actiefHref, props.items] as const,
    ([href], [vorigeHref]) =>
        void nextTick(() => {
            toonActief();
            streep.place(href !== vorigeHref);
        }),
);

// useId(), not a random number: the server render and the hydrating browser must produce the same id.
const uid = `im-tabbladen-${useId()}`;

const gegroepeerd = computed(() => props.items.some((item) => item.groep !== undefined && item.groep !== ''));

const reeksen = computed(() => {
    const uit: { groep: string; items: Tabblad[] }[] = [];
    for (const item of props.items) {
        const groep = item.groep ?? '';
        const laatste = uit[uit.length - 1];
        if (laatste !== undefined && laatste.groep === groep) {
            laatste.items.push(item);
        } else {
            uit.push({ groep, items: [item] });
        }
    }

    return uit;
});

function linkProps(item: Tabblad): Record<string, unknown> {
    return { ...(item.attributen ?? {}), [props.adresProp]: item.href };
}
</script>

<template>
    <nav
        ref="strook"
        class="im-tabs"
        :class="{ 'im-tabs--scrollbaar': scrollbaar }"
        :aria-label="label"
        :data-im-streep="streep.visible.value ? '' : undefined"
    >
        <template v-if="!gegroepeerd">
            <component
                :is="as"
                v-for="item in items"
                :key="item.href"
                v-bind="linkProps(item)"
                class="im-tab"
                :aria-current="item.href === actiefHref ? 'page' : undefined"
            >
                {{ item.label }}
            </component>
        </template>
        <template v-else>
            <div
                v-for="(reeks, index) in reeksen"
                :key="`${index}:${reeks.groep}`"
                class="im-tabs-groep"
                :role="reeks.groep ? 'group' : undefined"
                :aria-labelledby="reeks.groep ? `${uid}-groep-${index}` : undefined"
            >
                <span v-if="reeks.groep" :id="`${uid}-groep-${index}`" class="im-tabs-groep-label">{{ reeks.groep }}</span>
                <div class="im-tabs-groep-items">
                    <component
                        :is="as"
                        v-for="item in reeks.items"
                        :key="item.href"
                        v-bind="linkProps(item)"
                        class="im-tab"
                        :aria-current="item.href === actiefHref ? 'page' : undefined"
                    >
                        {{ item.label }}
                    </component>
                </div>
            </div>
        </template>
        <span
            v-if="streep.visible.value"
            class="im-streep"
            :class="{ 'im-streep--glijdt': streep.gliding.value }"
            :style="streep.style.value"
            aria-hidden="true"
            @transitionend="streep.settle()"
        />
    </nav>
</template>
