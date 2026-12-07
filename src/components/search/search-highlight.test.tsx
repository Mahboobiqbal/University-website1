import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SearchHighlight } from "./search-highlight";

const { mockPathname, mockSearchParams } = vi.hoisted(() => ({
  mockPathname: { current: "/fee-structure" },
  mockSearchParams: { current: new URLSearchParams("") },
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname.current,
  useSearchParams: () => mockSearchParams.current,
}));

afterEach(() => {
  mockPathname.current = "/fee-structure";
  mockSearchParams.current = new URLSearchParams("");
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

function renderPage(content: ReactNode) {
  return render(
    <>
      <header>Site header should not be highlighted</header>
      <main>{content}</main>
      <SearchHighlight />
    </>
  );
}

describe("SearchHighlight", () => {
  it("marks every occurrence of the searched terms inside main", () => {
    mockSearchParams.current = new URLSearchParams("q=fee");
    renderPage(
      <p>
        The fee structure lists the annual fee for every programme.
      </p>
    );

    const marks = document.querySelectorAll("mark.uos-search-highlight");
    expect(marks).toHaveLength(2);
    expect(marks[0].textContent).toBe("fee");
    expect(document.querySelector("main")?.textContent).toContain("annual fee");
  });

  it("matches case-insensitively and leaves other regions alone", () => {
    mockSearchParams.current = new URLSearchParams("q=LIBRARY");
    render(
      <>
        <main>
          <p>Visit the Library for books.</p>
        </main>
        <footer>Library footer text</footer>
        <SearchHighlight />
      </>
    );

    const marks = document.querySelectorAll("mark.uos-search-highlight");
    expect(marks).toHaveLength(1);
    expect(marks[0].textContent).toBe("Library");
    // Footer is outside <main>, so it must stay untouched.
    expect(document.querySelector("footer")?.innerHTML).toBe(
      "Library footer text"
    );
  });

  it("does nothing when there is no query", () => {
    mockSearchParams.current = new URLSearchParams("");
    renderPage(<p>Ordinary page text with no highlights.</p>);

    expect(document.querySelectorAll("mark")).toHaveLength(0);
  });

  it("highlights a multi-word query only as a whole phrase", () => {
    mockSearchParams.current = new URLSearchParams("q=mahboob ur rahman");
    renderPage(
      <p>
        Mr. Mahboob Ur Rahman serves the university. Rahuman and ur text stay
        plain; Mahboob alone is not enough.
      </p>
    );

    const marks = document.querySelectorAll("mark.uos-search-highlight");
    expect(marks).toHaveLength(1);
    expect(marks[0].textContent).toBe("Mahboob Ur Rahman");
  });

  it("matches a phrase across dashes and extra whitespace", () => {
    mockSearchParams.current = new URLSearchParams("q=mahboob ur rahman");
    renderPage(<p>Contact Mahboob-ur-Rahman today.</p>);

    const marks = document.querySelectorAll("mark.uos-search-highlight");
    expect(marks).toHaveLength(1);
    expect(marks[0].textContent).toBe("Mahboob-ur-Rahman");
  });

  it("highlights a multi-word query only as a whole phrase", () => {
    mockSearchParams.current = new URLSearchParams("q=mahboob ur rahman");
    renderPage(
      <p>
        Mr. Mahboob Ur Rahman serves the university. Rahuman and ur text stay
        plain; Mahboob alone is not enough.
      </p>
    );

    const marks = document.querySelectorAll("mark.uos-search-highlight");
    expect(marks).toHaveLength(1);
    expect(marks[0].textContent).toBe("Mahboob Ur Rahman");
  });

  it("matches a phrase across dashes and extra whitespace", () => {
    mockSearchParams.current = new URLSearchParams("q=mahboob ur rahman");
    renderPage(<p>Contact Mahboob-ur-Rahman today.</p>);

    const marks = document.querySelectorAll("mark.uos-search-highlight");
    expect(marks).toHaveLength(1);
    expect(marks[0].textContent).toBe("Mahboob-ur-Rahman");
  });

  it("removes highlights on unmount", () => {
    mockSearchParams.current = new URLSearchParams("q=fee");
    const { unmount } = renderPage(<p>The fee is listed here.</p>);
    expect(document.querySelectorAll("mark.uos-search-highlight")).toHaveLength(1);

    unmount();
    expect(document.body.querySelectorAll("mark")).toHaveLength(0);
  });

  it("re-highlights when the query changes", () => {
    mockSearchParams.current = new URLSearchParams("q=fee");
    const { rerender } = renderPage(<p>The fee and the library desk.</p>);
    expect(document.querySelectorAll("mark.uos-search-highlight")).toHaveLength(1);

    mockSearchParams.current = new URLSearchParams("q=library");
    rerender(
      <>
        <header>Site header should not be highlighted</header>
        <main>
          <p>The fee and the library desk.</p>
        </main>
        <SearchHighlight />
      </>
    );

    const marks = document.querySelectorAll("mark.uos-search-highlight");
    expect(marks).toHaveLength(1);
    expect(marks[0].textContent).toBe("library");
  });
});
