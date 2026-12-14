/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedragveld.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bedragveld",
  "naam": "Bedragveld",
  "categorie": "Formulieren en invoer",
  "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
  "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
  "standaard": "Duizendtallen tijdens typen",
  "accent": null,
  "heeftGedrag": true
};

/** Bedragveld — Formulieren en invoer. */
export default function Bedragveld(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("bedragveld", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="bedragveld"
      {...rest}
    >
      <div class="veld" style={{ width: "100%", "max-width": "14rem" }}>
      <label class="veld__label" for="bv-bedrag">Bedrag</label>
      <div class="veld__omhulsel">
      <input class="invoer" id="bv-bedrag" inputMode="decimal" value="1.234,56" style={{ "padding-left": "1.6rem", "text-align": "right", "padding-right": "2.4rem" }} />
      <span style={{ position: "absolute", left: ".65rem", "pointer-events": "none", color: "var(--on-surface-variant)", "font-size": ".85rem" }}>€</span>
      <span class="veld__eenheid">EUR</span>
      </div>
      <div class="veld__hulp" data-uitleg="">Plakken mag: € 1.234,56 of 1,234.56.</div>
      </div>
    </div>
  );
}

Bedragveld.meta = meta;
