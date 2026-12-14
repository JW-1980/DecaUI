<script setup lang="ts">
/**
 * teller · the count badge (an unread count on a bell or a menu row) with the figure that rolls to its new value.
 * Decorative by design: the badge is `aria-hidden`, and the control that carries it states the count in its own
 * accessible name or description. The badge itself does not move.
 *
 * Ported from Nutricompare resources/js/Components/Notifications/UnreadBadge.vue (5c8c8e0b) without Tailwind; the
 * placements are `hoek` (inside a round icon button's corner), `buiten` (on the outer corner of a bordered button)
 * and `regel` (after a label). The host's control must be positioned for `hoek` and `buiten`.
 */
import RollendGetal from './RollendGetal.vue';

withDefaults(
    defineProps<{
        /** What the badge says: the count, or `9+`. */
        tekst: string;
        plaats?: 'hoek' | 'buiten' | 'regel';
    }>(),
    { plaats: 'hoek' },
);
</script>

<template>
    <span
        class="im-telbadge"
        :class="{ 'im-telbadge--hoek': plaats === 'hoek', 'im-telbadge--buiten': plaats === 'buiten' }"
        aria-hidden="true"
    >
        <RollendGetal :tekst="tekst" />
    </span>
</template>
