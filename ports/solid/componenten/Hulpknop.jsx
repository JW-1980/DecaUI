/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};

/** HulpKnop — Vensters en context. */
export default function Hulpknop(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("hulpknop", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="hulpknop"
      {...rest}
    >
      <div class="demo">
      <div class="demo__rij">
      <span style={{ "font-size": ".8125rem" }}>Periode vergrendelen</span>
      <button class="hulpknop" data-hulp="" aria-expanded="false" aria-label="Uitleg over vergrendelen">?</button>
      </div>
      <div class="hulp" data-paneel="" hidden>
      <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>
      </div>
      </div>
    </div>
  );
}

Hulpknop.meta = meta;
