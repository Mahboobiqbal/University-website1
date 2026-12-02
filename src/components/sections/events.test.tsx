import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EventsSection } from "./events";
import { LanguageProvider } from "@/components/providers/language-provider";

vi.mock("framer-motion", () => ({
  motion: new Proxy({}, { get: () => (props: Record<string, unknown>) => <div {...props} /> }),
  useReducedMotion: () => false,
}));

function renderEvents() {
  return render(
    <LanguageProvider>
      <EventsSection />
    </LanguageProvider>
  );
}

describe("EventsSection", () => {
  it("renders events carousel controls and toggles pause", async () => {
    const user = userEvent.setup();
    renderEvents();

    expect(screen.getByRole("region", { name: "Events And Latest News" })).toBeInTheDocument();
    const pause = screen.getByRole("button", { name: "Pause events carousel" });
    await user.click(pause);
    expect(screen.getByRole("button", { name: "Play events carousel" })).toHaveAttribute("aria-pressed", "true");
  });
});
