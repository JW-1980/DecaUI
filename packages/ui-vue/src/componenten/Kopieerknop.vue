<script setup lang="ts">
/**
 * kopieerknop · "Vinkje tekenen" (catalogue standard). A button that copies a text to the clipboard. When the copy
 * succeeds a tick draws itself in the place of the copy icon; the words that say what happened are the status line,
 * a polite live region that is in the page from the start (an empty region stays in the accessibility tree).
 * When the clipboard is not available or refuses, a read-only field with the text appears and is selected, and the
 * status says to copy it by hand.
 *
 * Ported from the copy part of Nutricompare resources/js/Components/ShareButton.vue (5c8c8e0b), as a component of
 * its own. Change against the source: the status line is always rendered; the source inserted it together with its
 * first words (`v-if`), and a live region that appears with its text is not reliably announced.
 */
import { computed, nextTick, ref } from 'vue';
import { useTeksten } from '../teksten';

const props = withDefaults(
    defineProps<{
        /** The text to copy. */
        tekst: string;
        /** The button's text; the provided or default "Kopiëren" when left out. */
        label?: string;
        /** Accessible name of the manual field. */
        veldLabel?: string;
    }>(),
    { label: undefined, veldLabel: undefined },
);

const emit = defineEmits<{ gekopieerd: []; mislukt: [] }>();

const teksten = useTeksten();

type Fase = 'rust' | 'gekopieerd' | 'handmatig' | 'mislukt';
const fase = ref<Fase>('rust');
const veld = ref<HTMLInputElement | null>(null);

const status = computed(() => {
    switch (fase.value) {
        case 'gekopieerd':
            return teksten.gekopieerd;
        case 'handmatig':
            return teksten.kopieerZelf;
        case 'mislukt':
            return teksten.kopierenMislukt;
        default:
            return '';
    }
});

async function handmatig(): Promise<void> {
    fase.value = 'handmatig';
    emit('mislukt');
    await nextTick();
    veld.value?.focus();
    veld.value?.select();
}

async function kopieer(): Promise<void> {
    // A second press starts from rest, so the tick draws again and the same words are announced again.
    if (fase.value !== 'rust') {
        fase.value = 'rust';
        await nextTick();
    }
    if (props.tekst === '') {
        fase.value = 'mislukt';
        emit('mislukt');

        return;
    }
    if (typeof navigator === 'undefined' || navigator.clipboard === undefined) {
        await handmatig();

        return;
    }
    try {
        await navigator.clipboard.writeText(props.tekst);
        fase.value = 'gekopieerd';
        emit('gekopieerd');
    } catch {
        await handmatig();
    }
}
</script>

<template>
    <span class="im-kopieer">
        <button type="button" class="im-kopieer-knop im-druk" @click="kopieer">
            <svg v-if="fase === 'gekopieerd'" class="im-vinkje im-kopieer-icoon" viewBox="0 0 24 24" aria-hidden="true" data-im-vinkje>
                <path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <svg v-else class="im-kopieer-icoon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
            {{ label ?? teksten.kopieer }}
        </button>
        <span class="im-kopieer-status" role="status" aria-live="polite">{{ status }}</span>
        <input
            v-if="fase === 'handmatig'"
            ref="veld"
            class="im-kopieer-veld"
            type="text"
            readonly
            :value="tekst"
            :aria-label="veldLabel ?? teksten.kopieerVeld"
            @focus="($event.target as HTMLInputElement).select()"
        >
    </span>
</template>
