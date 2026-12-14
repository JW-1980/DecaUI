/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};

/** Keuzelijst — Formulieren en invoer. */
export default function Keuzelijst(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("keuzelijst", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="keuzelijst"
      {...rest}
    >
      <div class="veld" style={{ width: "100%", "max-width": "20rem" }}>
      <label class="veld__label" for="kl-gb">Grootboekrekening</label>
      <select class="select" id="kl-gb">
      <option>4400 · Crediteuren</option>
      <option>4700 · Inkopen kantoor</option>
      <option>8100 · Rente en bankkosten</option>
      </select>
      <div class="veld__hulp">De laatste keuze staat bovenaan.</div>
      </div>
    </div>
  );
}

Keuzelijst.meta = meta;
