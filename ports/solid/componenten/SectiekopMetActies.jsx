/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sectiekop-met-acties.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "sectiekop-met-acties",
  "naam": "Sectiekop",
  "categorie": "Basisbediening",
  "wat": "Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx (samen met MeerUitleg).",
  "props": "titel, kopNiveau (2, 3, 4), acties, id",
  "standaard": "Inklapbare sectie",
  "accent": null,
  "heeftGedrag": false
};

/** Sectiekop — Basisbediening. */
export default function SectiekopMetActies(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("sectiekop-met-acties", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="sectiekop-met-acties"
      {...rest}
    >
      <div class="sectiekop" style={{ width: "100%" }}>
      <div class="sectiekop__titel">Recente boekingen <span class="statuslabel statuslabel--neutraal">24</span></div>
      <div class="sectiekop__acties">
      <button class="knop knop--tekst" style={{ "font-size": ".78rem" }}>Alles bekijken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      </div>
      </div>
    </div>
  );
}

SectiekopMetActies.meta = meta;
