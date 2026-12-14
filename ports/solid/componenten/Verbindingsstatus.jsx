/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};

/** Verbindingsstatus — Statusbalkonderdelen. */
export default function Verbindingsstatus(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("verbindingsstatus", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="verbindingsstatus"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="statusbalk" style={{ "border-radius": "8px", width: "100%" }}>
      <span class="statusitem" data-verbinding=""><span class="statusitem__stip"></span><span data-tekst="">Online</span></span>
      <button class="knop knop--tekst" style={{ "font-size": ".68rem", "min-height": "1.8rem" }} data-wissel="">Simuleer offline</button>
      </div>
      <div class="veld__hulp">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>
      </div>
    </div>
  );
}

Verbindingsstatus.meta = meta;
