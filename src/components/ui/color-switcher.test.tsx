import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { ColorSwitcher } from "./color-switcher";
import { LanguageProvider } from "@/components/providers/language-provider";

function renderSwitcher() {
  return render(
    <LanguageProvider>
      <ColorSwitcher />
    </LanguageProvider>
  );
}

afterEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.classList.remove("high-contrast");
});

describe("ColorSwitcher", () => {
  it("opens, applies a palette, and closes on Escape", async () => {
    const user = userEvent.setup();
    renderSwitcher();

    const trigger = screen.getByRole("button", { name: "Change colour theme" });
    await user.click(trigger);
    expect(screen.getByRole("dialog", { name: "Appearance settings" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: /^Emerald/ }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("emerald");
    expect(window.localStorage.getItem("uos-theme")).toBe("emerald");

    await user.keyboard("{Escape}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("toggles high contrast from the panel and persists it", async () => {
    const user = userEvent.setup();
    renderSwitcher();

    await user.click(screen.getByRole("button", { name: "Change colour theme" }));
    await user.click(screen.getByRole("button", { name: /High contrast/ }));

    expect(document.documentElement.classList.contains("high-contrast")).toBe(true);
    expect(window.localStorage.getItem("uos-high-contrast")).toBe("true");
  });
});
