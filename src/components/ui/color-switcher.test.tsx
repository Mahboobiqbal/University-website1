import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ColorSwitcher } from "./color-switcher";
import { LanguageProvider } from "@/components/providers/language-provider";
import {
  BUILT_IN_THEMES,
  makeCustomTheme,
  saveCustomTheme,
  writeCustomThemes,
} from "@/lib/theme";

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

  it("hydrates without a mismatch when custom themes are stored", async () => {
    writeCustomThemes([]);
    const tree = (
      <LanguageProvider>
        <ColorSwitcher />
      </LanguageProvider>
    );
    const markup = renderToString(tree);
    const container = document.createElement("div");
    container.innerHTML = markup;
    document.body.appendChild(container);

    saveCustomTheme(
      makeCustomTheme("Local palette", "Saved palette", BUILT_IN_THEMES[0].vars, "local-palette")
    );
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const root = hydrateRoot(container, tree);

    try {
      await act(async () => undefined);
      expect(consoleError.mock.calls.flat().join(" ")).not.toContain("Hydration failed");

      const user = userEvent.setup();
      await user.click(screen.getByRole("button", { name: "Change colour theme" }));
      expect(await screen.findByText("Local palette")).toBeVisible();
    } finally {
      await act(async () => root.unmount());
      consoleError.mockRestore();
    }
  });
});
