/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bannerkaart",
  "naam": "BannerKaart",
  "categorie": "AI en begeleiding",
  "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
  "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
  "standaard": "Uitleg die openvouwt",
  "accent": null,
  "heeftGedrag": false
};

/** BannerKaart — AI en begeleiding. */
export default function Bannerkaart(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("bannerkaart", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="bannerkaart"
      {...rest}
    >
      <div class="bannerkaart" style={{ width: "100%" }}>
      <span class="chip d-chip d-chip--merk" style={{ "align-self": "start" }}>Nieuw</span>
      <div class="bannerkaart__titel">Btw-aangifte in één keer</div>
      <div class="bannerkaart__tekst">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>
      <div><button class="knop knop--primair" style={{ "min-height": "2.3rem", "font-size": ".76rem" }}>Zo werkt het</button></div>
      </div>
    </div>
  );
}

Bannerkaart.meta = meta;
