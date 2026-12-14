/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumveld.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "datumveld",
  "naam": "Datumveld",
  "categorie": "Formulieren en invoer",
  "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
  "props": "waarde, onWijzig, onGelezen of ISO-modus iso, onIso (§12e), min, max, kalender (standaard aan)",
  "standaard": "Lezing in gewone taal",
  "accent": null,
  "heeftGedrag": true
};

/** Datumveld — Formulieren en invoer. */
export default function Datumveld(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("datumveld", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="datumveld"
      {...rest}
    >
      <div class="veld" style={{ width: "100%", "max-width": "13rem" }}>
      <label class="veld__label" for="dv-datum">Factuurdatum</label>
      <input class="invoer invoer--datum" id="dv-datum" inputMode="numeric" placeholder="dd-mm-jjjj" value="14-03-2026" aria-describedby="dv-hulp" />
      <div class="veld__hulp" id="dv-hulp">Vorm: 14-03-2026.</div>
      </div>
    </div>
  );
}

Datumveld.meta = meta;
