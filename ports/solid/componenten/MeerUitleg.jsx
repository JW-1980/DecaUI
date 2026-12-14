/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/meer-uitleg.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "meer-uitleg",
  "naam": "MeerUitleg",
  "categorie": "Basisbediening",
  "wat": "Eén korte zin met de link ‘meer…’ (Knop variant=\"link\") die de rest ter plaatse uitklapt; ‘minder’ klapt in; aria-expanded/aria-controls (CLAUDE.md §4.14; COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx.",
  "props": "kort, meer, meerLabel, minderLabel, grootte (klein, inleiding), standaardOpen, id, dichtInDom (§12e)",
  "standaard": "Pijltje dat meedraait",
  "accent": null,
  "heeftGedrag": true
};

/** MeerUitleg — Basisbediening. */
export default function MeerUitleg(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("meer-uitleg", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="meer-uitleg"
      {...rest}
    >
      <div class="meer-uitleg" style={{ width: "100%" }}>
      <button class="meer-uitleg__knop" aria-expanded="false" aria-controls="mu-inhoud">Waarom deze boeking? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
      <div id="mu-inhoud" hidden>
      De tegenrekening volgt uit de regel in de bankmutatie. DecaUI toont nooit een bedrag zonder herkomst.
      </div>
      </div>
    </div>
  );
}

MeerUitleg.meta = meta;
