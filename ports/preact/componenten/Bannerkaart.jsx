/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json. */
import { useEffect, useRef } from "preact/hooks";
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

/**
 * BannerKaart — AI en begeleiding.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Bannerkaart({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("bannerkaart", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="bannerkaart"
      {...rest}
    >
      <div className="bannerkaart" style={{ width: "100%" }}>
      <span className="chip d-chip d-chip--merk" style={{ alignSelf: "start" }}>Nieuw</span>
      <div className="bannerkaart__titel">Btw-aangifte in één keer</div>
      <div className="bannerkaart__tekst">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>
      <div><button className="knop knop--primair" style={{ minHeight: "2.3rem", fontSize: ".76rem" }}>Zo werkt het</button></div>
      </div>
    </div>
  );
}

Bannerkaart.meta = meta;
