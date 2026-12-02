import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Bestandskiezer, type BestandskiezerHandvat } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

function veld(container: HTMLElement): HTMLInputElement {
  return container.querySelector("input[type=file]") as HTMLInputElement;
}

describe("Bestandskiezer", () => {
  it("opent het verborgen bestandsveld bij een klik op de knop", async () => {
    const { container } = render(<Bestandskiezer onKies={() => {}}>Foto kiezen</Bestandskiezer>);
    const klik = vi.spyOn(veld(container), "click");
    await userEvent.click(screen.getByRole("button", { name: "Foto kiezen" }));
    expect(klik).toHaveBeenCalledTimes(1);
  });

  it("geeft de gekozen bestanden als lijst door aan onKies", async () => {
    const onKies = vi.fn();
    const { container } = render(<Bestandskiezer multiple accept="image/png" onKies={onKies}>Kiezen</Bestandskiezer>);
    const a = new File(["a"], "a.png", { type: "image/png" });
    const b = new File(["b"], "b.png", { type: "image/png" });
    await userEvent.upload(veld(container), [a, b]);
    expect(onKies).toHaveBeenCalledTimes(1);
    expect(onKies.mock.calls[0]?.[0]).toEqual([a, b]);
    expect(Array.isArray(onKies.mock.calls[0]?.[0])).toBe(true);
  });

  it("zet accept, multiple en capture op het veld en laat ze weg als ze niet zijn gevraagd", () => {
    const { container, rerender } = render(
      <Bestandskiezer accept="image/jpeg,image/png" capture="environment" multiple onKies={() => {}}>
        Foto maken
      </Bestandskiezer>,
    );
    expect(veld(container)).toHaveAttribute("accept", "image/jpeg,image/png");
    expect(veld(container)).toHaveAttribute("capture", "environment");
    expect(veld(container).multiple).toBe(true);
    rerender(<Bestandskiezer onKies={() => {}}>Foto kiezen</Bestandskiezer>);
    expect(veld(container)).not.toHaveAttribute("capture");
    expect(veld(container)).not.toHaveAttribute("accept");
    expect(veld(container).multiple).toBe(false);
  });

  it("leegt de waarde na een keuze, zodat hetzelfde bestand opnieuw gekozen kan worden", async () => {
    const onKies = vi.fn();
    const { container } = render(<Bestandskiezer onKies={onKies}>Kiezen</Bestandskiezer>);
    const bestand = new File(["x"], "x.png", { type: "image/png" });
    await userEvent.upload(veld(container), bestand);
    expect(veld(container).value).toBe("");
    await userEvent.upload(veld(container), bestand);
    expect(onKies).toHaveBeenCalledTimes(2);
    expect(onKies.mock.calls[1]?.[0]).toEqual([bestand]);
  });

  it("roept onKies niet aan als de gebruiker niets kiest", () => {
    const onKies = vi.fn();
    const { container } = render(<Bestandskiezer onKies={onKies}>Kiezen</Bestandskiezer>);
    fireEvent.change(veld(container), { target: { files: [] } });
    expect(onKies).not.toHaveBeenCalled();
  });

  it("is uitgeschakeld: knop en veld staan uit en een klik opent niets", async () => {
    const { container } = render(<Bestandskiezer disabled onKies={() => {}}>Kiezen</Bestandskiezer>);
    const klik = vi.spyOn(veld(container), "click");
    const knop = screen.getByRole("button", { name: "Kiezen" });
    expect(knop).toBeDisabled();
    expect(veld(container)).toBeDisabled();
    await userEvent.click(knop);
    expect(klik).not.toHaveBeenCalled();
  });

  it("zet knop en veld uit zolang de knop bezig is", () => {
    const { container } = render(<Bestandskiezer bezig onKies={() => {}}>Bezig…</Bestandskiezer>);
    expect(screen.getByRole("button", { name: "Bezig…" })).toBeDisabled();
    expect(veld(container)).toBeDisabled();
  });

  it("houdt het veld buiten de tabvolgorde en de toegankelijkheidsboom; alleen de knop is focusbaar", async () => {
    const { container } = render(<Bestandskiezer onKies={() => {}}>Kiezen</Bestandskiezer>);
    const input = veld(container);
    expect(input.hidden).toBe(true);
    expect(input).toHaveAttribute("tabindex", "-1");
    expect(input).toHaveAttribute("aria-hidden", "true");
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "Kiezen" })).toHaveFocus();
    await userEvent.tab();
    expect(input).not.toHaveFocus();
  });

  it("geeft de Knop-props door: variant, icoon en een knop met alleen een pictogram", () => {
    render(
      <>
        <Bestandskiezer variant="secundair" icoon={<svg data-testid="icoon" />} onKies={() => {}}>
          Galerij
        </Bestandskiezer>
        <Bestandskiezer alleenIcoon icoon={<svg />} aria-label="Foto toevoegen" onKies={() => {}} />
      </>,
    );
    expect(screen.getByRole("button", { name: "Galerij" })).toHaveClass("border-outline-variant");
    expect(screen.getByTestId("icoon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Foto toevoegen" })).toBeInTheDocument();
  });

  it("opent het kiesvenster ook via de ref", () => {
    const ref = createRef<BestandskiezerHandvat>();
    const { container } = render(<Bestandskiezer ref={ref} onKies={() => {}}>Kiezen</Bestandskiezer>);
    const klik = vi.spyOn(veld(container), "click");
    ref.current?.open();
    expect(klik).toHaveBeenCalledTimes(1);
    expect(ref.current?.knop).toBe(screen.getByRole("button", { name: "Kiezen" }));
  });

  it("voldoet aan WCAG 2.1 A en AA", async () => {
    const { container } = render(
      <div>
        <Bestandskiezer onKies={() => {}}>Foto kiezen</Bestandskiezer>
        <Bestandskiezer alleenIcoon icoon={<svg aria-hidden="true" />} aria-label="Bijlage toevoegen" capture="environment" onKies={() => {}} />
        <Bestandskiezer disabled onKies={() => {}}>Uitgeschakeld</Bestandskiezer>
      </div>,
    );
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
