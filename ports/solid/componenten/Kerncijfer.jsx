/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kerncijfer.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kerncijfer",
  "naam": "Kerncijfer / Kerncijfers",
  "categorie": "Meerstapsformulieren",
  "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
  "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
  "standaard": "Tegels die optillen",
  "accent": "Uitgelichte tegel",
  "heeftGedrag": false
};

/** Kerncijfer / Kerncijfers — Meerstapsformulieren. */
export default function Kerncijfer(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("kerncijfer", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="kerncijfer"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="kerncijfer">
      <span class="kerncijfer__label">Omzet dit kwartaal</span>
      <span class="kerncijfer__waarde">€ 52.480,50</span>
      <span class="kerncijfer__rij"><span class="percentage percentage--op">+12,4%</span> t.o.v. vorig kwartaal</span>
      </div>
      <div class="kerncijfers" style={{ "margin-top": ".4rem" }}>
      <div class="kerncijfer"><span class="kerncijfer__label">Openstaand</span><span class="kerncijfer__waarde" style={{ "font-size": "1.2rem" }}>€ 8.240,00</span></div>
      <div class="kerncijfer"><span class="kerncijfer__label">Mutaties</span><span class="kerncijfer__waarde" style={{ "font-size": "1.2rem" }}>128</span></div>
      </div>
      </div>
    </div>
  );
}

Kerncijfer.meta = meta;
