import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FaqSection } from "./faq";
import { LanguageProvider } from "@/components/providers/language-provider";

vi.mock("framer-motion", () => ({
  motion: new Proxy({}, { get: () => (props: Record<string, unknown>) => <div {...props} /> }),
  useReducedMotion: () => false,
}));

function renderFaq() {
  return render(
    <LanguageProvider>
      <FaqSection />
    </LanguageProvider>
  );
}

describe("FaqSection", () => {
  it("renders admission questions and expands an answer", async () => {
    const user = userEvent.setup();
    renderFaq();

    expect(
      screen.getByRole("heading", { name: "Questions before you apply?" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Contact admissions/i })
    ).toHaveAttribute("href", "/contact");

    const question = screen.getByText("How can I apply for admission?");
    const details = question.closest("details");
    expect(details).not.toHaveAttribute("open");

    await user.click(question);
    expect(details).toHaveAttribute("open");
  });
});
