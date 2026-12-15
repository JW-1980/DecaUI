/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/watermerk.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "watermerk",
  "naam": "Watermerk",
  "categorie": "Documenten en rapporten",
  "wat": "Diagonaal watermerk over een document of scherm.",
  "props": "tekst, toon, grootte, dekking",
  "standaard": "Conceptwatermerk",
  "accent": "Van concept naar vastgesteld",
  "heeftGedrag": false
};

/** Watermerk — Documenten en rapporten. */
export default function Watermerk(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("watermerk", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="watermerk"
      {...rest}
    >
      <div class="watermerk" style={{ width: "100%" }}>
      <span class="watermerk__tekst">CONCEPT</span>
      <div style={{ position: "absolute", left: ".7rem", top: ".6rem", "font-family": "var(--d-mono)", "font-size": ".55rem", color: "var(--on-surface-variant)", "text-transform": "uppercase", "letter-spacing": ".06em" }}>Nog niet verstuurd</div>
      </div>
    </div>
  );
}

Watermerk.meta = meta;
