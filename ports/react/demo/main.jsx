import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { alle, componenten } from "../index.js";

function Galerij() {
  return (
    <div className="port-app">
      <header className="port-kop">
        <div>
          <a className="port-kop__merk" href="../../index.html">
            <span aria-hidden="true">◆</span>DecaUI-poorten
          </a>
          <h1 className="port-kop__titel">React</h1>
          <p className="port-kop__onder">
            Alle {componenten.length} componenten, gerenderd door de React-poort.
            Let op de StrictMode-guard: elke initialisatie start maar één keer.
          </p>
        </div>
        <div className="port-kop__acties">
          <a className="port-knop" href="../../index.html">Alle poorten</a>
          <a className="port-knop" href="../../vanille/index.html">Vanille</a>
        </div>
      </header>
      <main className="port-grid">
        {componenten.map((c) => {
          const Component = alle[c.id];
          return (
            <article className="port-kaart" key={c.id} data-component={c.id}>
              <header className="port-kaart__kop">
                <div>
                  <h2 className="port-kaart__naam">{c.naam}</h2>
                  <p className="port-kaart__categorie">{c.categorie}</p>
                </div>
              </header>
              <div className="port-kaart__vak">
                <div className="port-podium">{Component ? <Component /> : "Onbekend"}</div>
              </div>
              <footer className="port-kaart__voet">
                <span className="port-telling">{c.standaard || "geen immersive standaard"}</span>
              </footer>
            </article>
          );
        })}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Galerij />
  </StrictMode>,
);
