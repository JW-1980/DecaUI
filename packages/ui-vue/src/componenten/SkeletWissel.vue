<script setup lang="ts">
/**
 * toestanden · "Skelet naar inhoud" (catalogue standard). A skeleton that turns into the content it stood in for:
 * both share one grid cell, the skeleton fades out while the content fades in, once, and the page does not jump
 * between the two. The skeleton slot is the host's own loading placeholder and brings its own status region; it is
 * gone from the document when the fade ends.
 *
 *   <SkeletWissel :laden="bezig" onthoud-als="facturen">
 *     <template #skelet>...</template>
 *     <FactuurLijst :rijen="rijen" />
 *   </SkeletWissel>
 *
 * How tall the content will be is not known while it loads. With `onthoudAls` the height it had the last time (this
 * tab, this window width) is held open under the skeleton, so content of the same size lands without moving what
 * follows. On a first visit, or when session storage is closed, the skeleton's own height stands.
 *
 * Ported from Nutricompare resources/js/immersive/SkeletonSwap.vue (5c8c8e0b); classes renamed to
 * `.im-skelet-wissel` (ui-blade uses `.im-wissel` for its bewaarstatus), the storage key to `im-skelet-wissel:`.
 */
import { nextTick, onMounted, ref, watch } from 'vue';

const props = withDefaults(
    defineProps<{
        /** True while the content is not there yet. */
        laden: boolean;
        /** A name for this block, unique in the application (include the record's id). */
        onthoudAls?: string;
    }>(),
    { onthoudAls: undefined },
);

defineSlots<{ default?: () => unknown; skelet?: () => unknown }>();

const inhoud = ref<HTMLElement | null>(null);
/**
 * A skeleton was on screen in this instance. Only then does the content fade in (budget rule 5): content that is there
 * from the start, after a server render or when the block is mounted again by a filter or a sort, appears at once.
 */
const naSkelet = ref(props.laden);
const reserve = ref<string | undefined>(undefined);
const sleutel = (): string => `im-skelet-wissel:${props.onthoudAls}`;

function onthouden(): number | null {
    try {
        const opgeslagen = JSON.parse(window.sessionStorage.getItem(sleutel()) ?? 'null') as { hoogte?: unknown; breedte?: unknown } | null;

        return opgeslagen !== null && opgeslagen.breedte === window.innerWidth && typeof opgeslagen.hoogte === 'number' && opgeslagen.hoogte > 0
            ? opgeslagen.hoogte
            : null;
    } catch {
        return null;
    }
}

async function onthoud(): Promise<void> {
    if (props.onthoudAls === undefined || props.laden) {
        return;
    }
    await nextTick();
    const hoogte = inhoud.value?.getBoundingClientRect().height ?? 0;
    if (hoogte <= 0) {
        return;
    }
    try {
        window.sessionStorage.setItem(sleutel(), JSON.stringify({ hoogte: Math.round(hoogte), breedte: window.innerWidth }));
    } catch {
        // Storage is closed: the next visit starts from the skeleton's own height.
    }
}

onMounted(() => {
    if (props.onthoudAls !== undefined && props.laden) {
        const hoogte = onthouden();
        reserve.value = hoogte === null ? undefined : `${hoogte}px`;
    }
    void onthoud();
});

watch(
    () => props.laden,
    (laden) => {
        if (laden) {
            naSkelet.value = true;
        }
        void onthoud();
    },
);
</script>

<template>
    <div class="im-skelet-wissel" :style="laden && reserve ? { minHeight: reserve } : undefined">
        <Transition name="im-skelet">
            <div v-if="laden" data-im-skelet>
                <slot name="skelet" />
            </div>
        </Transition>
        <div v-if="!laden" ref="inhoud" class="im-skelet-wissel__inhoud" :class="{ 'im-skelet-wissel__inhoud--na-skelet': naSkelet }">
            <slot />
        </div>
    </div>
</template>
