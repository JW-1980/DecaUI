/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldgroep.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};

/** Veldgroep — Formulier- en weergavebouwstenen. */
export default function Veldgroep(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("veldgroep", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="veldgroep"
      {...rest}
    >
      <fieldset class="veldgroep veldgroep--2" style={{ width: "100%", border: "0", padding: "0", margin: "0" }}>
      <legend class="veld__label" style={{ "margin-bottom": ".4rem", "font-size": ".8125rem", "font-weight": "600" }}>Periode</legend>
      <div class="veld"><label class="veld__label" for="vg-1">Van</label><input class="invoer" id="vg-1" value="01-01-2026" /></div>
      <div class="veld"><label class="veld__label" for="vg-2">Tot en met</label><input class="invoer" id="vg-2" value="31-03-2026" /></div>
      </fieldset>
    </div>
  );
}

Veldgroep.meta = meta;
