// Alleen voor tests: draait axe-core (WCAG 2.1 A en AA) op een DOM-element.
import axe from "axe-core";

export async function controleerToegankelijkheid(element: Element): Promise<string[]> {
  const uitkomst = await axe.run(element, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
    // jsdom berekent geen layout; kleurcontrast is in DESIGN.md §2 gemeten en wordt in Playwright
    // (echte browser) gecontroleerd.
    rules: { "color-contrast": { enabled: false } },
  });
  return uitkomst.violations.map(
    (v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`,
  );
}
