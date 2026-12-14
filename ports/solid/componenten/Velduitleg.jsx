/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/velduitleg.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "velduitleg",
  "naam": "VeldUitleg",
  "categorie": "Vensters en context",
  "wat": "Het i-icoon naast een veldlabel (HULP-3): korte uitleg in een niet-modale popover, Meer uitleg opent het hulppaneel bij de alinea van het veld. Elk standaardveld krijgt het met de prop uitleg; de app bouwt die prop met veldUitleg(route, element) uit apps/web/src/hulp/veldhulp.ts. Ontwerp ZES-B9 (operator-opdracht, zonder Stitch): design/verkenning-premium/hulp-herkomst.html — pictogram 16 px in een rond vlak van 28 px (aanraakdoel 44 px), indigo bij aanwijzen en open, popover dekkend met dunne rand en zachte schaduw. In een Keuzerondjegroep staat het icoon buiten de legend, zodat de groepsnaam alleen het label is.",
  "props": "label, uitleg (kort, onMeer, anker, titel, meerLabel)",
  "standaard": "Rustig met focusrand",
  "accent": "Zachte opkomst",
  "heeftGedrag": true
};

/** VeldUitleg — Vensters en context. */
export default function Velduitleg(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("velduitleg", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="velduitleg"
      {...rest}
    >
      <div class="velduitleg" style={{ width: "100%", "max-width": "22rem" }}>
      <span class="velduitleg__term">Kostendrager
      <button class="hulpknop" aria-label="Uitleg over kostendrager" data-tip="">?</button>
      </span>
      <span data-uitleg="" hidden>De kostenplaats binnen een project. Laat leeg als de boeking niet aan een project hangt.</span>
      <input class="invoer" value="Marketing" aria-label="Kostendrager" />
      </div>
    </div>
  );
}

Velduitleg.meta = meta;
