/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kaart.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kaart",
  "naam": "Kaart",
  "categorie": "Basisbediening",
  "wat": "Container met kop, icoon, acties en instelbare padding; diepte via tint en rand.",
  "props": "titel, niveau, icoon, acties, as, padding",
  "standaard": "Hoogteniveaus",
  "accent": null,
  "heeftGedrag": false
};

/** Kaart — Basisbediening. */
export default function Kaart(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("kaart", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="kaart"
      {...rest}
    >
      <div class="kaart" data-klikbaar="ja" style={{ width: "100%" }}>
      <div class="kaart__kop">
      <div>
      <div class="kaart__meta">Grootboek · 4400</div>
      <div class="kaart__titel">Crediteuren</div>
      </div>
      <div class="kaart__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg></div>
      </div>
      <p style={{ "font-size": ".78rem", color: "var(--on-surface-variant)" }}>14 openstaande posten, samen € 8.240,50.</p>
      <div class="kaart__voet"><span>Laatst geboekt 12-03</span><span class="bedrag">€ 8.240,50</span></div>
      </div>
    </div>
  );
}

Kaart.meta = meta;
