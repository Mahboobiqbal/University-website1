import { describe, expect, it } from "vitest";
import { searchSiteContent } from "./site-search";

describe("searchSiteContent", () => {
  it("finds programmes by eligibility and course content, not only by programme title", () => {
    const results = searchSiteContent("FSc Pre-Engineering");

    expect(results.some((result) => result.category === "Program")).toBe(true);
  });

  it("finds office staff by name", () => {
    const results = searchSiteContent("Khurshid Alam");

    expect(results.some((result) => result.href === "/administration/university-advancement-financial-aid")).toBe(
      true
    );
  });

  it("finds complaint categories by their descriptions", () => {
    const results = searchSiteContent("harassment");

    expect(results.some((result) => result.href === "/complaints")).toBe(true);
  });

  it("requires every query term and ranks title matches first", () => {
    const results = searchSiteContent("computer science");

    expect(results[0]?.title).toMatch(/computer science/i);
    expect(searchSiteContent("computer nonmatchingword")).toHaveLength(0);
  });
});
