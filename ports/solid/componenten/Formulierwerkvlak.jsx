/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formulierwerkvlak.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "formulierwerkvlak",
  "naam": "Formulierwerkvlak / FormulierSectie",
  "categorie": "Basisbediening",
  "wat": "Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint.",
  "props": "titel, omschrijving, icoon, kopActies, onSubmit, noValidate, links, rechts, uitleg, bezig; sectie: titel, uitleg, kolommen",
  "standaard": "Sectie met focus tint zacht",
  "accent": null,
  "heeftGedrag": false
};

/** Formulierwerkvlak / FormulierSectie — Basisbediening. */
export default function Formulierwerkvlak(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("formulierwerkvlak", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="formulierwerkvlak"
      {...rest}
    >
      <div class="werkvlak" style={{ width: "100%" }}>
      <div class="werkvlak__kop"><div class="werkvlak__titel">Nieuwe relatie</div><div class="veld__hulp">Twee velden zijn verplicht.</div></div>
      <div class="veld">
      <label class="veld__label veld__label--verplicht" for="fw-naam">Naam</label>
      <input class="invoer" id="fw-naam" placeholder="Bijv. Studio Noord" />
      </div>
      <div class="veld">
      <label class="veld__label" for="fw-mail">E-mail</label>
      <input class="invoer" id="fw-mail" type="email" placeholder="naam@voorbeeld.nl" />
      </div>
      </div>
    </div>
  );
}

Formulierwerkvlak.meta = meta;
