{{--
    keuzerondje, "Tegels met vinkpunt" (css/keuzerondje.css of this package): the native radio itself, restyled.
    All attributes (name, value, checked, required, …) go to the input. With a slot the input is wrapped in a
    label (class `labelClass`) with the slot as its text:
      labelClass="im-keuzetegel"  a tile of the standard; put the tiles in a <fieldset class="im-keuzetegels">
      default .im-keuzelabel      an ordinary list line (css/blade.css), where only the dot grows
--}}
@props(['checked' => false, 'labelClass' => 'im-keuzelabel'])

@if($slot->isEmpty())
    <input type="radio" @checked($checked) {{ $attributes->class('im-keuzerondje') }}>
@else
    <label class="{{ $labelClass }}">
        <input type="radio" @checked($checked) {{ $attributes->class('im-keuzerondje') }}>
        <span>{{ $slot }}</span>
    </label>
@endif
