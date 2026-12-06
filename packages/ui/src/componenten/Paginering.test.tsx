import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Paginering } from "../index";

describe("Paginering", () => {
  it("toont de huidige pagina en roept de aanroeper aan", async () => {
    const gebruiker = userEvent.setup();
    const opPagina = vi.fn();
    render(<Paginering pagina={2} aantalPaginas={3} onPagina={opPagina} />);
    expect(screen.getByText("Pagina 2 van 3")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Vorige" }));
    expect(opPagina).toHaveBeenLastCalledWith(1);
    await gebruiker.click(screen.getByRole("button", { name: "Volgende" }));
    expect(opPagina).toHaveBeenLastCalledWith(3);
  });

  it("schakelt de randen uit", () => {
    render(<Paginering pagina={1} aantalPaginas={1} onPagina={() => {}} />);
    expect(screen.getByRole("button", { name: "Vorige" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Volgende" })).toBeDisabled();
  });

  it("verbergt zich bij één pagina als dat gevraagd is", () => {
    const { container } = render(<Paginering pagina={1} aantalPaginas={1} onPagina={() => {}} verbergBijEenPagina />);
    expect(container).toBeEmptyDOMElement();
  });

  it("toont een eigen samenvatting en pagina-grootte", async () => {
    const gebruiker = userEvent.setup();
    const opGrootte = vi.fn();
    render(
      <Paginering
        pagina={1}
        aantalPaginas={4}
        onPagina={() => {}}
        samenvatting="1–25 van 100"
        toonAantal={false}
        grootte={25}
        groottes={[10, 25, 50]}
        onGrootte={opGrootte}
      />,
    );
    expect(screen.getByText("1–25 van 100")).toBeInTheDocument();
    expect(screen.getByText("Pagina 1 van 4")).toHaveClass("sr-only");
    await gebruiker.selectOptions(screen.getByLabelText("Rijen per pagina"), "50");
    expect(opGrootte).toHaveBeenCalledWith(50);
  });

  it("toont paginanummers met een korte reeks en aria-current", async () => {
    const gebruiker = userEvent.setup();
    const opPagina = vi.fn();
    render(<Paginering pagina={5} aantalPaginas={12} onPagina={opPagina} nummers />);
    expect(screen.getByRole("button", { name: "Pagina 5" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Pagina 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pagina 12" })).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Pagina 6" }));
    expect(opPagina).toHaveBeenCalledWith(6);
  });

  it("begrenst ongeldige waarden en toont een opgeslagen paginagrootte", () => {
    render(
      <Paginering
        pagina={Number.NaN}
        aantalPaginas={3}
        onPagina={() => {}}
        grootte={20}
        groottes={[10, 25]}
        onGrootte={() => {}}
      />,
    );
    expect(screen.getByText("Pagina 1 van 3")).toBeInTheDocument();
    expect(screen.getByLabelText("Rijen per pagina")).toHaveValue("20");
  });

  it("verbergt de balk bij één pagina, ook met een samenvatting", () => {
    const { container } = render(
      <Paginering pagina={1} aantalPaginas={1} onPagina={() => {}} verbergBijEenPagina samenvatting="1–1 van 1" />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
