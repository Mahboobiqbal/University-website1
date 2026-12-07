import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Header } from "./header";
import { LanguageProvider } from "@/components/providers/language-provider";

const { push, getPathname } = vi.hoisted(() => ({
  push: vi.fn(),
  getPathname: vi.fn(() => "/"),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => getPathname(),
  useRouter: () => ({ push }),
}));

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderHeader() {
  return render(
    <LanguageProvider>
      <Header />
    </LanguageProvider>
  );
}

describe("Header", () => {
  it("does not render the announcement bar", () => {
    renderHeader();

    expect(screen.queryByText(/Admissions Open for Fall 2026/i)).not.toBeInTheDocument();
  });

  it("opens mega dropdown menus on hover", async () => {
    const user = userEvent.setup();
    renderHeader();

    const academics = screen.getByRole("button", { name: "Academics" });
    await user.hover(academics);

    expect(academics).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /English & Foreign Languages/ })).toBeInTheDocument();
    expect(
      screen.queryByText("Religious, Languages, Humanities & Legal Studies")
    ).not.toBeInTheDocument();
  });

  it("maps the Administration nav item to its own data", async () => {
    const user = userEvent.setup();
    renderHeader();

    const administration = screen.getByRole("button", { name: "Administration" });
    expect(administration).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Innovation/ })).not.toBeInTheDocument();

    await user.click(administration);
    expect(screen.getByRole("link", { name: /VC Secretariat/ })).toBeInTheDocument();
  });

  it("opens the command palette when the search button is clicked", async () => {
    const user = userEvent.setup();
    renderHeader();

    const handler = vi.fn();
    window.addEventListener("uos:open-command-palette", handler);

    await user.click(screen.getAllByRole("button", { name: "Open search" })[0]);

    expect(handler).toHaveBeenCalledTimes(1);
    window.removeEventListener("uos:open-command-palette", handler);
  });

  it("renders safely without throwing when pathname is null", () => {
    getPathname.mockReturnValueOnce(null as unknown as string);
    expect(() => renderHeader()).not.toThrow();
  });
});
