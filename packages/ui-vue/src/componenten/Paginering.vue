<script setup lang="ts">
/**
 * paginering · "Verschuivende pil" (catalogue standard). A centred strip of 44px page links; the current page's disc
 * is one pill that glides to the page the reader chose. While the pill is placed the current link drops its own
 * fill; before that (server render, first paint) and when it cannot be measured the link keeps it, so the page is
 * never unmarked. A page that changed for another reason (a filter, a sort) is placed without movement.
 *
 * `links` has the shape of Laravel's paginator payload: `{ url, label, active }`, the first item the previous step
 * and the last the next step; an item without `url` between them is a gap ("…"). The labels are rendered as plain
 * text, never as HTML: the previous and next steps show an arrow and carry their own accessible name, so Laravel's
 * `&laquo; Previous` is not needed. Render-agnostic as Tabbladen: `as`, `adresProp` and `linkAttributen` (for
 * example `{ preserveScroll: true, only: ['rijen'] }` with Inertia's `Link`).
 *
 * Ported from Nutricompare resources/js/Components/Pagination.vue (5c8c8e0b). Changes: no Inertia, no `v-dompurify-
 * html` (plain text, so no HTML from the payload reaches the page), no `trans()`, Dutch prop names.
 */
import { nextTick, ref, watch, type Component } from 'vue';
import { useSlidingIndicator } from '../immersief/slidingIndicator';
import { useTeksten, vulIn } from '../teksten';

export interface PaginaLink {
    url: string | null;
    label: string;
    active: boolean;
}

const props = withDefaults(
    defineProps<{
        links: ReadonlyArray<PaginaLink>;
        /** Name of the navigation landmark; set it when a page has two pagers. */
        label?: string;
        /** One line with the range shown ("1 tot 24 van 60 resultaten"), a polite live region above the strip. */
        samenvatting?: string;
        as?: string | Component;
        adresProp?: string;
        /** Extra props or attributes for every page link. */
        linkAttributen?: Record<string, unknown>;
        vorigeLabel?: string;
        volgendeLabel?: string;
    }>(),
    {
        label: undefined,
        samenvatting: undefined,
        as: 'a',
        adresProp: 'href',
        linkAttributen: undefined,
        vorigeLabel: undefined,
        volgendeLabel: undefined,
    },
);

const teksten = useTeksten();
const strook = ref<HTMLElement | null>(null);

const pil = useSlidingIndicator(strook, {
    activeSelector: '[aria-current="page"]',
    itemSelector: '.im-pagina',
    shape: 'box',
    // The landmark's own name tells two pagers on one page apart; the next page of the same list has the same key.
    memoryKey: () => `paginering:${props.label ?? ''}`,
});

watch(
    () => props.links.find((link) => link.active)?.label,
    () => void nextTick(() => pil.place(true)),
);

const isVorige = (index: number): boolean => index === 0;
const isVolgende = (index: number): boolean => index === props.links.length - 1;
const isWeglating = (link: PaginaLink, index: number): boolean => link.url === null && !isVorige(index) && !isVolgende(index);

/** Accessible name: the visible label of a step is an arrow, and a bare digit in a row of eight needs the word. */
function linkLabel(link: PaginaLink, index: number): string {
    if (isVorige(index)) {
        return props.vorigeLabel ?? teksten.vorigePagina;
    }
    if (isVolgende(index)) {
        return props.volgendeLabel ?? teksten.volgendePagina;
    }

    return vulIn(teksten.pagina, { nummer: link.label });
}

function zichtbaar(link: PaginaLink, index: number): string {
    if (isVorige(index)) {
        return '‹';
    }
    if (isVolgende(index)) {
        return '›';
    }

    return link.label;
}

function linkProps(link: PaginaLink): Record<string, unknown> {
    return { ...(props.linkAttributen ?? {}), [props.adresProp]: link.url };
}
</script>

<template>
    <div class="im-paginering-wortel">
        <!--
            One root that stays: the summary's live region is in the page from the first render and is never mounted
            again, so a new summary (another page, a filter) is announced; it is not taken out and put back with its
            text, also not when the strip appears or goes because the number of pages changed.
        -->
        <p class="im-paginering-samenvatting" aria-live="polite" aria-atomic="true">{{ samenvatting ?? '' }}</p>
        <nav v-if="links.length > 3" :aria-label="label ?? teksten.paginering" class="im-paginering">
            <div ref="strook" class="im-paginering-strook" :data-im-pil="pil.visible.value ? '' : undefined">
                <span
                    v-if="pil.visible.value"
                    class="im-pil"
                    :class="{ 'im-pil--glijdt': pil.gliding.value }"
                    :style="pil.style.value"
                    aria-hidden="true"
                    @transitionend="pil.settle()"
                />
                <template v-for="(link, index) in links" :key="index">
                    <span v-if="isWeglating(link, index)" class="im-pagina im-pagina--weglating">{{ link.label }}</span>
                    <span
                        v-else-if="link.url === null"
                        class="im-pagina im-pagina--uit"
                        role="link"
                        aria-disabled="true"
                        :aria-label="linkLabel(link, index)"
                    >{{ zichtbaar(link, index) }}</span>
                    <component
                        :is="as"
                        v-else
                        v-bind="linkProps(link)"
                        class="im-pagina"
                        :class="{ 'im-pagina--stap': isVorige(index) || isVolgende(index) }"
                        :aria-current="link.active ? 'page' : undefined"
                        :aria-label="linkLabel(link, index)"
                    >{{ zichtbaar(link, index) }}</component>
                </template>
            </div>
        </nav>
    </div>
</template>
