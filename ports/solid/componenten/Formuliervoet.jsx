/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

/** FormulierVoet — Basisbediening. */
export default function Formuliervoet(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("formuliervoet", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="formuliervoet"
      {...rest}
    >
      <div class="werkvlak" style={{ width: "100%" }}>
      <div class="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
      <div class="werkvlak__voet">
      <button class="knop knop--tekst">Annuleren</button>
      <button class="knop knop--secundair">Concept bewaren</button>
      <button class="knop knop--primair">Opslaan</button>
      </div>
      </div>
    </div>
  );
}

Formuliervoet.meta = meta;
