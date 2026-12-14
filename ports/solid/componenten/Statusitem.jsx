/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statusitem.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};

/** Statusitem — Statusbalkonderdelen. */
export default function Statusitem(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("statusitem", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="statusitem"
      {...rest}
    >
      <div class="statusbalk" style={{ "border-radius": "8px", width: "100%" }}>
      <span class="statusitem"><span class="statusitem__stip"></span>Verbonden</span>
      <span class="statusitem">laatst bewaard 14:05</span>
      <span class="statusitem statusitem--bezig"><span class="statusitem__stip"></span>Bezig…</span>
      <span class="statusitem">v1.0.0</span>
      </div>
    </div>
  );
}

Statusitem.meta = meta;
