{{--
    voortgangsbalk, "Aandacht bij bijna vol" (css/voortgangsbalk.css of this package). In the source port this
    component was called progress-bar.

    percent      0-100, clamped and rounded down to a whole number
    label        visible caption above the bar; it also names the bar (aria-labelledby)
    tone         primary | success | gold | accent | citrus: picks one of the --immersie-vulling-* tokens
    srLabel      name for assistive technology when there is no label; with a label it becomes an extra
                 description
    labelledby   id of an element elsewhere that names the bar (wins over label)
    valueText    aria-valuetext (default "<percent>%")
    fallbackLabel name when there is no label, srLabel or labelledby (default "Voortgang"; pass the host's own
                 translation here: this package has no translation helper)
    track        CSS colour of the track (for a dark scene): a hex colour, a colour name, var(--name) or one
                 colour function without nesting (rgb, hsl, oklch, …); anything else falls back to the default
    height       a CSS length (px, rem, em, %, …) or var(--name); anything else falls back to the default (8px).
                 Both go into an inline style="" (as do the value and the fill), so a page with a Content Security
                 Policy needs style-src to allow inline style attributes ('unsafe-inline' or 'unsafe-hashes' with
                 the hashes); without that the bar shows no value.
    attention    true adds .is-aandacht (a value past its limit); say so in text next to the bar as well
    The fill is as wide as the track and moves with a transform, so a changing value never animates width.
--}}
@props([
    'percent' => 0,
    'label' => null,
    'tone' => 'primary',
    'srLabel' => null,
    'labelledby' => null,
    'valueText' => null,
    'fallbackLabel' => 'Voortgang',
    'track' => null,
    'height' => null,
    'attention' => false,
])

@php
    $percent = max(0, min(100, (int) $percent));
    $fill = match ($tone) {
        'success' => 'var(--immersie-vulling-succes)',
        'gold' => 'var(--immersie-vulling-goud)',
        'accent' => 'var(--immersie-vulling-accent)',
        'citrus' => 'var(--immersie-vulling-citrus)',
        default => 'var(--immersie-vulling-primair)',
    };
    $labelId = $label ? 'im-voortgang-'.\Illuminate\Support\Str::random(8) : null;
    // Only plain values reach the inline style: no ";", braces, quotes or url().
    $track = is_string($track) && preg_match('/^(#[0-9a-fA-F]{3,8}|[a-zA-Z]+|var\(--[a-zA-Z0-9_-]+\)|(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([0-9a-zA-Z.,%\s\/+-]*\))$/', trim($track)) ? trim($track) : null;
    $height = is_string($height) && preg_match('/^(0|\d*\.?\d+(px|rem|em|%|vh|vw|svh|dvh|lvh|ch|ex|lh|rlh)|var\(--[a-zA-Z0-9_-]+\))$/', trim($height)) ? trim($height) : null;
    $style = "--im-waarde: {$percent}%; --im-vulling: {$fill}".($track ? "; --im-spoor: {$track}" : '').($height ? "; height: {$height}" : '');
@endphp

<div {{ $attributes }}>
    @if($label)
        <div class="im-voortgangsbalk-kop">
            <span id="{{ $labelId }}" class="im-voortgangsbalk-label">{{ $label }}</span>
            <span class="im-voortgangsbalk-waarde" aria-hidden="true">{{ $percent }}%</span>
        </div>
    @endif
    <div @class(['im-voortgangsbalk', 'is-aandacht' => $attention]) role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="{{ $percent }}" aria-valuetext="{{ $valueText ?? $percent.'%' }}"
        @if($labelledby ?? $labelId) aria-labelledby="{{ $labelledby ?? $labelId }}" @else aria-label="{{ $srLabel ?? $fallbackLabel }}" @endif
        @if($srLabel && $labelId) aria-describedby="{{ $labelId }}-sr" @endif
        style="{{ $style }}">
        <span></span>
    </div>
    @if($srLabel && $labelId)
        <span id="{{ $labelId }}-sr" class="im-sr-only">{{ $srLabel }}</span>
    @endif
</div>
