/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/getalveld.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "getalveld",
  "naam": "Getalveld",
  "categorie": "Formulieren en invoer",
  "wat": "Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen.",
  "props": "waarde, onWijzig, decimalen, voorvoegsel, nasuffix",
  "standaard": "Pijltoetsen met tik",
  "accent": null,
  "heeftGedrag": true
};

/** Getalveld — Formulieren en invoer. */
export default function Getalveld(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("getalveld", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="getalveld"
      {...rest}
    >
      <div class="veld" style={{ width: "100%", "max-width": "13rem" }}>
      <label class="veld__label" for="gv-aantal">Aantal</label>
      <div style={{ display: "flex", gap: ".3rem" }}>
      <button class="knop knop--secundair" data-min="" aria-label="Eén minder" style={{ width: "2.75rem", padding: "0" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></button>
      <input class="invoer" id="gv-aantal" type="text" inputMode="numeric" value="12" style={{ "text-align": "center", flex: "1" }} />
      <button class="knop knop--secundair" data-plus="" aria-label="Eén meer" style={{ width: "2.75rem", padding: "0" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
      </div>
      <div class="veld__hulp">Stap 1, minstens 1.</div>
      </div>
    </div>
  );
}

Getalveld.meta = meta;
