import "../index.js";
import { componenten } from "../index.js";

const app = document.getElementById("app");

for (const c of componenten) {
  const kaart = document.createElement("article");
  kaart.className = "port-kaart";
  kaart.dataset.component = c.id;
  kaart.innerHTML = `
    <header class="port-kaart__kop">
      <div>
        <h2 class="port-kaart__naam">${c.naam}</h2>
        <p class="port-kaart__categorie">${c.categorie}</p>
      </div>
    </header>
    <div class="port-kaart__vak"><div class="port-podium"></div></div>
    <footer class="port-kaart__voet">
      <span class="port-telling">${c.standaard || "geen immersive standaard"}</span>
    </footer>`;
  const vak = kaart.querySelector(".port-podium");
  const element = document.createElement("deca-" + c.id);
  vak.append(element);
  app.append(kaart);
}
