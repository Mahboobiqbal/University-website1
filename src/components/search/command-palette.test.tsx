import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CommandPalette } from "./command-palette";
import { LanguageProvider } from "@/components/providers/language-provider";

const { push } = vi.hoisted(() => ({
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

function renderPalette() {
  return render(
    <LanguageProvider>
      <CommandPalette />
    </LanguageProvider>
  );
}

function openPalette() {
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
}

describe("CommandPalette", () => {
  it("shows results for a query", async () => {
    renderPalette();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          results: [
            {
              title: "Dr. Amjad Ali",
              href: "/faculty/computer-software-technology/dr-amjad-ali",
              category: "Faculty",
              description: "Associate Professor in Computer & Software Technology",
              role: "Associate Professor",
            },
            {
              title: "Dr. Amjad Ali",
              href: "/faculty/mathematics-statistics/dr-amjad-ali",
              category: "Faculty",
              description: "Assistant Professor of Mathematics",
              role: "Assistant Professor",
            },
          ],
        }),
      })
    );

    const user = userEvent.setup();
    openPalette();
    await user.type(
      screen.getByRole("combobox", { name: "Search the University of Swat" }),
      "amjad"
    );

    expect(await screen.findAllByRole("option")).toHaveLength(2);
    expect(screen.getByText("Associate Professor")).toBeInTheDocument();
    expect(screen.getByText("Assistant Professor")).toBeInTheDocument();
  });

  it("shows popular searches before any query is typed", () => {
    renderPalette();
    openPalette();

    expect(screen.getByText("Popular searches")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Admissions" })).toBeInTheDocument();
  });
});
