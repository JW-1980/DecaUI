{{--
    selectievakje, "Tekenend vinkje" (css/selectievakje.css of this package): the native checkbox itself,
    restyled. All attributes (name, value, checked, required, …) go to the input. With a slot the
    input is wrapped in a label (class `labelClass`, default .im-keuzelabel from css/blade.css) with the slot
    as its text.
--}}
@props(['checked' => false, 'labelClass' => 'im-keuzelabel'])

@if($slot->isEmpty())
    <input type="checkbox" @checked($checked) {{ $attributes->class('im-selectievakje') }}>
@else
    <label class="{{ $labelClass }}">
        <input type="checkbox" @checked($checked) {{ $attributes->class('im-selectievakje') }}>
        <span>{{ $slot }}</span>
    </label>
@endif
