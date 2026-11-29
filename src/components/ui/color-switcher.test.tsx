import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ColorSwitcher } from "./color-switcher";
import { LanguageProvider } from "@/components/providers/language-provider";

function renderSwitcher() {
  return render(
    <LanguageProvider>
      <ColorSwitcher />
    </LanguageProvider>
  );
}

describe("ColorSwitcher", () => {
  it("opens, selects a color, and closes on Escape", async () => {
    const user = userEvent.setup();
    renderSwitcher();

    const trigger = screen.getByRole("button", { name: "Open color switcher" });
    await user.click(trigger);
    expect(screen.getByRole("dialog", { name: "Color Switcher" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Select color Green" }));
    expect(document.documentElement.style.getPropertyValue("--brand")).toBe("#1f3624");

    await user.keyboard("{Escape}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
