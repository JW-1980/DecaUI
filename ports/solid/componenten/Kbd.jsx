/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kbd.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kbd",
  "naam": "Kbd",
  "categorie": "Basisbediening",
  "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
  "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
  "standaard": "Rustige toets",
  "accent": null,
  "heeftGedrag": false
};

/** Kbd — Basisbediening. */
export default function Kbd(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("kbd", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="kbd"
      {...rest}
    >
      <div class="demo">
      <div class="demo__rij"><span class="kbd">⌘</span><span class="kbd">K</span><span class="aantal" style={{ color: "var(--on-surface-variant)", "font-size": ".75rem" }}>Commandopalet</span></div>
      <div class="demo__rij"><span class="kbd kbd--groot">⌘</span><span class="kbd kbd--groot">↵</span><span class="aantal" style={{ color: "var(--on-surface-variant)", "font-size": ".75rem" }}>Boeken en sluiten</span></div>
      <div class="demo__rij"><span class="kbd">Esc</span><span class="aantal" style={{ color: "var(--on-surface-variant)", "font-size": ".75rem" }}>Sluiten</span></div>
      </div>
    </div>
  );
}

Kbd.meta = meta;
