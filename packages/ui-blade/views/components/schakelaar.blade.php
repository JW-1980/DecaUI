{{--
    schakelaar, "Standtekst die meeschuift" (css/schakelaar.css of this package).

    Default: a real checkbox with role="switch" inside a label; it posts `value` when on and, with
    `offValue`, a hidden field when off. `as="button"` renders a <button role="switch"> instead, for a form
    that toggles on submit or a script that sets aria-checked. Give the accessible name with aria-labelledby
    or aria-label. Other attributes go to the checkbox or button.

    A disabled switch (disabled attribute) also disables the hidden offValue field, so a disabled switch posts
    nothing at all, like any disabled control.
    Array names (name="tags[]") are not supported with offValue: the hidden field would add an extra item to the
    array whether the switch is on or off. Use a separate name per switch instead.
--}}
@props([
    'name' => null,
    'value' => '1',
    'offValue' => null,
    'checked' => false,
    'as' => 'checkbox',
    'type' => 'submit',
    'on' => 'Aan',
    'off' => 'Uit',
    'state' => true,
])

@php
    $isOn = (bool) $checked;
    $disabledAttribute = $attributes->get('disabled');
    $isDisabled = $attributes->has('disabled') && $disabledAttribute !== false && $disabledAttribute !== null;
@endphp

@if($as === 'button')
    <button type="{{ $type }}" role="switch" aria-checked="{{ $isOn ? 'true' : 'false' }}" @if($name) name="{{ $name }}" value="{{ $value }}" @endif {{ $attributes->class('im-schakelaar') }}>
        <span class="im-schakelaar-spoor" aria-hidden="true"><span class="im-schakelaar-knop"></span></span>
        @if($state)
            <span class="im-schakelaar-stand" aria-hidden="true"><span class="im-schakelaar-uit">{{ $off }}</span><span class="im-schakelaar-aan">{{ $on }}</span></span>
        @endif
    </button>
@else
    @if($offValue !== null && $name)
        <input type="hidden" name="{{ $name }}" value="{{ $offValue }}" @disabled($isDisabled)>
    @endif
    <label class="im-schakelaar">
        <input type="checkbox" role="switch" @if($name) name="{{ $name }}" @endif value="{{ $value }}" @checked($isOn) {{ $attributes->class('im-schakelaar-invoer') }}>
        <span class="im-schakelaar-spoor" aria-hidden="true"><span class="im-schakelaar-knop"></span></span>
        @if($state)
            <span class="im-schakelaar-stand" aria-hidden="true"><span class="im-schakelaar-uit">{{ $off }}</span><span class="im-schakelaar-aan">{{ $on }}</span></span>
        @endif
    </label>
@endif
