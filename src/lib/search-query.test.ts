import { describe, expect, it } from "vitest";
import { highlightTerms, stemQueryTerm, withHighlightQuery } from "./search-query";

describe("withHighlightQuery", () => {
  it("appends the query as a q param", () => {
    expect(withHighlightQuery("/fee-structure", "fee structure")).toBe(
      "/fee-structure?q=fee%20structure"
    );
  });

  it("keeps hash anchors at the end of the URL", () => {
    expect(withHighlightQuery("/history#vice-chancellors", "mahboob")).toBe(
      "/history?q=mahboob#vice-chancellors"
    );
  });

  it("merges with an existing query string", () => {
    expect(withHighlightQuery("/admissions?page=2", "apply")).toBe(
      "/admissions?page=2&q=apply"
    );
  });

  it("leaves external URLs untouched", () => {
    expect(withHighlightQuery("https://exam.uswat.edu.pk/apply", "apply")).toBe(
      "https://exam.uswat.edu.pk/apply"
    );
  });

  it("returns the original href when the query is empty", () => {
    expect(withHighlightQuery("/library", "   ")).toBe("/library");
  });
});

describe("highlightTerms", () => {
  it("keeps a multi-word query as one whole phrase", () => {
    expect(highlightTerms("Fee Structure")).toEqual(["fee structure"]);
    expect(highlightTerms("mahboob ur rahman")).toEqual(["mahboob ur rahman"]);
  });

  it("stems plurals so complaints also highlights complaint", () => {
    expect(highlightTerms("complaints")).toEqual(["complaint"]);
    expect(highlightTerms("fee structures")).toEqual(["fee structure"]);
  });

  it("drops single-character noise for single-word queries", () => {
    expect(highlightTerms("a")).toEqual([]);
    expect(highlightTerms("fee")).toEqual(["fee"]);
  });

  it("returns nothing for an empty query", () => {
    expect(highlightTerms("   ")).toEqual([]);
  });
});

describe("stemQueryTerm", () => {
  it("strips plural s and es endings", () => {
    expect(stemQueryTerm("complaints")).toBe("complaint");
    expect(stemQueryTerm("admissions")).toBe("admission");
    expect(stemQueryTerm("campuses")).toBe("campus");
  });

  it("keeps words that legitimately end in s", () => {
    expect(stemQueryTerm("campus")).toBe("campus");
    expect(stemQueryTerm("status")).toBe("status");
    expect(stemQueryTerm("analysis")).toBe("analysis");
  });
});
