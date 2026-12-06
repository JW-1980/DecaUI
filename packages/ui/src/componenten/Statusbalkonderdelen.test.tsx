import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  AiStatusitem,
  Bewaarstatus,
  Statusitem,
  Syncstatus,
  syncstand,
  Verbindingsstatus,
  type BewaarstatusTeksten,
  type SyncstatusTeksten,
} from "../index";

describe("Statusitem", () => {
  it("is een stil span met de kleur van de toon en een verborgen pictogram", () => {
    render(
      <Statusitem icoon={<svg data-testid="ic" />} toon="succes" titel="Uitleg">
        Online
      </Statusitem>,
    );
    const item = screen.getByText("Online").closest("[data-immersief]") as HTMLElement;
    expect(item.tagName).toBe("SPAN");
    expect(item).toHaveAttribute("data-immersief", "toestand");
    expect(item).toHaveClass("text-status-succes-tekst");
    expect(item).not.toHaveAttribute("title");
    fireEvent.focus(item.parentElement as HTMLElement);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Uitleg");
    expect(item).not.toHaveAttribute("role");
    expect(item).not.toHaveAttribute("aria-live");
    expect(screen.getByTestId("ic").parentElement).toHaveAttribute("aria-hidden", "true");
  });

  it("is met live een statusregio die beleefd aankondigt", () => {
    render(
      <Statusitem icoon={null} toon="aandacht" live>
        Niet opgeslagen
      </Statusitem>,
    );
    const regio = screen.getByRole("status");
    expect(regio).toHaveAttribute("aria-live", "polite");
    expect(regio).toHaveTextContent("Niet opgeslagen");
  });

  it("is met onClick een knop die een dialoog aankondigt en uitgeklapt meldt", async () => {
    const klik = vi.fn();
    const { rerender } = render(
      <Statusitem icoon={null} onClick={klik} uitgeklapt={false}>
        Bewaargeschiedenis
      </Statusitem>,
    );
    const knop = screen.getByRole("button", { name: "Bewaargeschiedenis" });
    expect(knop).toHaveAttribute("aria-haspopup", "dialog");
    expect(knop).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(knop);
    expect(klik).toHaveBeenCalledTimes(1);
    rerender(
      <Statusitem icoon={null} onClick={klik} uitgeklapt>
        Bewaargeschiedenis
      </Statusitem>,
    );
    expect(knop).toHaveAttribute("aria-expanded", "true");
  });

  it("is met href een koppeling met de toegankelijke naam uit label", () => {
    render(
      <Statusitem icoon={null} href="#/x" label="AI: uit. Opent de AI-instellingen" toon="neutraal">
        AI: uit
      </Statusitem>,
    );
    const link = screen.getByRole("link", { name: "AI: uit. Opent de AI-instellingen" });
    expect(link).toHaveAttribute("href", "#/x");
    expect(link).toHaveClass("text-on-surface-variant");
  });

  it("beweegt niet bij het eerste tonen en vloeit pas over bij een andere stand", () => {
    const { rerender } = render(
      <Statusitem icoon={<svg data-testid="ic" />} stand="online">
        Online
      </Statusitem>,
    );
    expect(screen.getByTestId("ic").parentElement).not.toHaveClass("anim-statusitem-icoon");
    expect(screen.getByText("Online")).not.toHaveClass("anim-statusitem-tekst");
    rerender(
      <Statusitem icoon={<svg data-testid="ic" />} stand="offline">
        Offline
      </Statusitem>,
    );
    expect(screen.getByTestId("ic").parentElement).toHaveClass("anim-statusitem-icoon");
    expect(screen.getByText("Offline")).toHaveClass("anim-statusitem-tekst");
    expect(screen.getByText("Offline").closest("[data-stand]")).toHaveAttribute("data-stand", "offline");
  });
});

describe("Verbindingsstatus", () => {
  it.each([
    ["online", "text-status-succes-tekst"],
    ["offline", "text-status-aandacht-tekst"],
    ["verbinden", "text-status-info-tekst"],
    ["verbonden", "text-status-succes-tekst"],
    ["herverbinden", "text-status-aandacht-tekst"],
    ["niet-beschikbaar", "text-status-aandacht-tekst"],
  ] as const)("toont %s met de juiste toon", (stand, klasse) => {
    render(<Verbindingsstatus stand={stand} tekst={`Tekst ${stand}`} />);
    const item = screen.getByText(`Tekst ${stand}`).closest("[data-stand]") as HTMLElement;
    expect(item).toHaveClass(klasse);
    expect(item).toHaveAttribute("data-stand", stand);
  });

  it("is in de boekhouding stil en in de Hub een statusregio", () => {
    const { rerender } = render(<Verbindingsstatus stand="online" tekst="Online" />);
    expect(screen.queryByRole("status")).toBeNull();
    rerender(<Verbindingsstatus stand="verbonden" tekst="Verbonden" live />);
    expect(screen.getByRole("status")).toHaveTextContent("Verbonden");
  });
});

const BEWAAR: BewaarstatusTeksten = {
  aan: "Automatisch bewaren aan",
  bezig: "Opslaan…",
  bewaard: (tijd) => `Opgeslagen om ${tijd}`,
  fout: "Niet opgeslagen",
  titelAan: "Titel aan",
  titelFout: "Titel fout",
  opnieuwProberen: "Opnieuw proberen",
  negeren: "Negeren",
  geschiedenisOpen: "Bewaargeschiedenis openen",
  geschiedenisOpenKort: "Bewaargeschiedenis",
  geschiedenisTitel: "Bewaargeschiedenis",
  geschiedenisOndertitel: "Deze sessie",
  geschiedenisSluiten: "Sluiten",
  geschiedenisVoet: "Alleen op deze computer",
  geschiedenisLeeg: "Nog niets bewaard",
  geschiedenisLeegHulp: "Hier verschijnt wat u bewaart",
  geschiedenisNu: "Nu",
  geschiedenisBewaard: "Bewaard",
};
const MOMENTEN = [
  { tijd: "2026-11-25T13:32:07Z", naam: "Verkoopfactuur 2026-0142", route: "verkoop/1" },
  { tijd: "2026-11-25T13:30:00Z", naam: "Relatie Molenaar", route: "relaties/2" },
];

describe("Bewaarstatus", () => {
  it("zegt vóór de eerste opslag dat bewaren aan staat en opent een lege lade", async () => {
    render(<Bewaarstatus stand="wacht" laatsteBewaard={null} momenten={[]} teksten={BEWAAR} />);
    const knop = screen.getByRole("button", { name: /Automatisch bewaren aan/ });
    expect(knop).toHaveAccessibleName(/^Automatisch bewaren aan ?— Bewaargeschiedenis openen$/);
    expect(screen.queryByRole("status")).toBeNull();
    await userEvent.click(knop);
    const lade = await screen.findByRole("dialog", { name: "Bewaargeschiedenis" });
    expect(lade).toHaveTextContent("Nog niets bewaard");
    expect(within(lade).queryByRole("list")).toBeNull();
    expect(knop).toHaveAttribute("aria-expanded", "true");
  });

  it("toont het tijdstip van de laatste opslag en de momenten, nieuwste met Nu", async () => {
    render(<Bewaarstatus stand="bewaard" laatsteBewaard="2026-11-25T13:32:07Z" momenten={MOMENTEN} teksten={BEWAAR} />);
    const knop = screen.getByRole("button", { name: /^Opgeslagen om \d\d:\d\d/ });
    await userEvent.click(knop);
    const lade = await screen.findByRole("dialog", { name: "Bewaargeschiedenis" });
    const regels = within(lade).getAllByRole("listitem");
    expect(regels).toHaveLength(2);
    expect(regels[0]).toHaveTextContent("Verkoopfactuur 2026-0142");
    expect(regels[0]).toHaveTextContent("Nu");
    expect(regels[1]).not.toHaveTextContent("Nu");
    expect(lade).toHaveTextContent("Alleen op deze computer");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(knop);
  });

  it("laat een onleesbaar tijdstip als tekst staan", () => {
    render(<Bewaarstatus stand="bewaard" laatsteBewaard="geen-tijd" momenten={[]} teksten={BEWAAR} />);
    expect(screen.getByRole("button", { name: /Opgeslagen om geen-tijd/ })).toBeInTheDocument();
  });

  it("vloeit over van bewaard naar bezig, stil voor de schermlezer", () => {
    const { rerender } = render(<Bewaarstatus stand="bewaard" laatsteBewaard={null} momenten={[]} teksten={BEWAAR} />);
    rerender(<Bewaarstatus stand="bezig" laatsteBewaard={null} momenten={[]} teksten={BEWAAR} />);
    const knop = screen.getByRole("button", { name: /Opslaan…/ });
    expect(knop).toHaveAttribute("data-stand", "bezig");
    expect(knop.querySelector(".anim-statusitem-tekst")).not.toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("kondigt een mislukte opslag aan met opnieuw proberen en negeren, en houdt de geschiedenis bereikbaar", async () => {
    const opnieuw = vi.fn();
    const negeer = vi.fn();
    render(<Bewaarstatus stand="fout" laatsteBewaard={null} momenten={MOMENTEN} opnieuw={opnieuw} onNegeer={negeer} teksten={BEWAAR} />);
    const regio = screen.getByRole("status");
    expect(regio).toHaveTextContent("Niet opgeslagen");
    await userEvent.click(within(regio).getByRole("button", { name: "Opnieuw proberen" }));
    await userEvent.click(within(regio).getByRole("button", { name: "Negeren" }));
    expect(opnieuw).toHaveBeenCalledTimes(1);
    expect(negeer).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Bewaargeschiedenis" })).toHaveAttribute("aria-haspopup", "dialog");
  });

  it("toont bij een fout zonder herhaling en zonder momenten geen knoppen", () => {
    render(<Bewaarstatus stand="fout" laatsteBewaard={null} momenten={[]} teksten={BEWAAR} />);
    expect(screen.getByRole("status")).toHaveTextContent("Niet opgeslagen");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("AiStatusitem", () => {
  it("toont niets zonder samenvatting en zonder voortgang", () => {
    const { container } = render(<AiStatusitem />);
    expect(container).toBeEmptyDOMElement();
  });

  it("toont de samenvatting als koppeling in de kleur van de stand", () => {
    render(<AiStatusitem samenvatting={{ tekst: "AI: China", toon: "aandacht", href: "#/instellingen/ai" }} />);
    const link = screen.getByRole("link", { name: "AI: China" });
    expect(link).toHaveAttribute("href", "#/instellingen/ai");
    expect(link).toHaveClass("text-status-aandacht-tekst");
  });

  it("vult de chip naar de voortgang en heropent het venster", async () => {
    const open = vi.fn();
    const { rerender } = render(
      <AiStatusitem
        voortgang={{ soort: "bezig", tekst: "AI installeren · 42%", label: "AI installeren, 42 procent. Openen", procent: 42, voortgangLabel: "AI installeren", onOpen: open, id: "chip" }}
      />,
    );
    const balk = screen.getByRole("progressbar", { name: "AI installeren" });
    expect(balk).toHaveAttribute("aria-valuenow", "42");
    expect(balk).toHaveAttribute("aria-valuetext", "AI installeren · 42%");
    expect(balk).toHaveStyle({ transform: "scaleX(0.42)" });
    expect(balk.closest("[data-immersief]")).toHaveAttribute("data-immersief", "vulling");
    const knop = screen.getByRole("button", { name: "AI installeren, 42 procent. Openen" });
    expect(knop).toHaveAttribute("id", "chip");
    await userEvent.click(knop);
    expect(open).toHaveBeenCalledTimes(1);
    rerender(
      <AiStatusitem
        voortgang={{ soort: "bezig", tekst: "AI installeren", label: "AI installeren. Openen", procent: null, voortgangLabel: "AI installeren", onOpen: open }}
      />,
    );
    expect(balk).not.toHaveAttribute("aria-valuenow");
    expect(balk).toHaveStyle({ transform: "scaleX(0)" });
  });

  it("toont na een fout geen voortgangsbalk maar een knop om te verbergen", async () => {
    const verberg = vi.fn();
    render(
      <AiStatusitem
        voortgang={{ soort: "gestopt", tekst: "AI gestopt", label: "AI gestopt. Openen", procent: null, voortgangLabel: "AI installeren", onOpen: () => {}, onVerberg: verberg, verbergLabel: "Verbergen" }}
      />,
    );
    expect(screen.queryByRole("progressbar")).toBeNull();
    await act(async () => userEvent.click(screen.getByRole("button", { name: "Verbergen" })));
    expect(verberg).toHaveBeenCalledTimes(1);
  });
});

const SYNC: SyncstatusTeksten = {
  uit: "Sync uit",
  wacht: (n) => `${n} ${n === 1 ? "wacht" : "wachten"}`,
  geweigerd: (n) => `${n} geweigerd`,
  conflict: (n) => `${n} ${n === 1 ? "conflict" : "conflicten"}`,
  verstuurd: (tijd) => (tijd ? `Alles verstuurd om ${tijd}` : "Alles verstuurd"),
  uitleg: { uit: "Er wordt niets verstuurd.", wacht: "Wacht op de volgende ronde.", verstuurd: "Niets wacht.", geweigerd: "Niet automatisch herhaald.", conflict: "Kies in de conflictinbox." },
  doel: (s) => (s === "conflict" ? "Opent de conflictinbox." : "Opent Synchronisatie."),
};
const basis = { ingesteld: true, gekoppeld: true, wachtend: 0, geweigerd: 0, conflicten: 0 };

describe("Syncstatus", () => {
  it("leidt de zwaarste stand af en is uit zonder relay of koppeling", () => {
    expect(syncstand({ ...basis, ingesteld: false, wachtend: 3 })).toBe("uit");
    expect(syncstand({ ...basis, gekoppeld: false })).toBe("uit");
    expect(syncstand(basis)).toBe("verstuurd");
    expect(syncstand({ ...basis, wachtend: 2 })).toBe("wacht");
    expect(syncstand({ ...basis, wachtend: 2, geweigerd: 1 })).toBe("geweigerd");
    expect(syncstand({ ...basis, wachtend: 2, geweigerd: 1, conflicten: 1 })).toBe("conflict");
  });

  it("toont uit als neutrale koppeling naar de pagina", () => {
    render(<Syncstatus status={{ ...basis, ingesteld: false }} href="#/sync" teksten={SYNC} />);
    const link = screen.getByRole("link", { name: "Sync uit. Er wordt niets verstuurd. Opent Synchronisatie." });
    expect(link).toHaveAttribute("href", "#/sync");
    expect(link).toHaveClass("text-on-surface-variant");
  });

  it("noemt nooit gesynchroniseerd en toont de tijd alleen als die er is", () => {
    const { rerender } = render(<Syncstatus status={basis} href="#/sync" teksten={SYNC} />);
    expect(screen.getByRole("link")).toHaveTextContent("Alles verstuurd");
    rerender(<Syncstatus status={basis} href="#/sync" laatstVerstuurd="14:32" teksten={SYNC} />);
    expect(screen.getByRole("link")).toHaveTextContent("Alles verstuurd om 14:32");
    expect(screen.getByRole("link").textContent).not.toMatch(/gesynchroniseerd/i);
  });

  it("wijst bij een conflict naar de conflictinbox en noemt de geweigerde ook", () => {
    render(<Syncstatus status={{ ...basis, conflicten: 1, geweigerd: 2 }} href="#/sync" conflictHref="#/sync/conflicten" teksten={SYNC} />);
    const link = screen.getByRole("link", { name: "1 conflict. 2 geweigerd. Kies in de conflictinbox. Opent de conflictinbox." });
    expect(link).toHaveAttribute("href", "#/sync/conflicten");
    expect(link).toHaveClass("text-status-kritiek-tekst");
  });

  it("toont wachtende wijzigingen met het getal uit SyncStatus", () => {
    render(<Syncstatus status={{ ...basis, wachtend: 3 }} href="#/sync" teksten={SYNC} />);
    expect(screen.getByRole("link")).toHaveTextContent("3 wachten");
    expect(screen.getByRole("link")).toHaveClass("text-status-info-tekst");
  });
});
