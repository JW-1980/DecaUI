/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tipprompt.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tipprompt",
  "naam": "TipPromptKaart",
  "categorie": "AI en begeleiding",
  "wat": "Onopvallende tip-/partnerkaart met actie en uitklapbare uitleg.",
  "props": "id, label, titel, beschrijving, actie*, uitleg, onDismiss",
  "standaard": "Waarom zie ik dit, vloeiend",
  "accent": null,
  "heeftGedrag": true
};

/** TipPromptKaart — AI en begeleiding. */
export default function Tipprompt(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("tipprompt", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="tipprompt"
      {...rest}
    >
      <div class="tipprompt" style={{ width: "100%" }} data-tip="">
      <div class="tipprompt__kop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z" /></svg>Tip · van uw eigen gegevens</div>
      <div class="tipprompt__tekst">Vijf mutaties van deze maand lijken op vorige maand. Wilt u dezelfde regels toepassen?</div>
      <div class="demo__rij">
      <button class="knop knop--primair" style={{ "min-height": "2.2rem", "font-size": ".75rem" }} data-toe="">Toepassen</button>
      <button class="knop knop--tekst" style={{ "min-height": "2.2rem", "font-size": ".75rem" }} data-weg="">Niet meer tonen</button>
      </div>
      </div>
    </div>
  );
}

Tipprompt.meta = meta;
