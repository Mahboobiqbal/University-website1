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

  it("ranks the current office holder ahead of a historical leadership listing", () => {
    const results = searchSiteContent("Mahboob Ur Rahman");

    expect(results[0]?.href).toBe("/administration/treasurer");
    expect(results[0]?.category).toBe("Administration");
  });

  it("links historical leadership records to the history page that lists them", () => {
    const results = searchSiteContent("Mahboob Ur Rahman");

    const registrar = results.find((result) => result.role === "Registrar");
    expect(registrar?.href).toBe("/history#vice-chancellors");
    expect(registrar?.category).toBe("Leadership");
  });

  it("treats spacing and case differences in a name as equivalent", () => {
    const compact = searchSiteContent("sanaullah").map((result) => result.title);
    const spaced = searchSiteContent("Dr. Sana Ullah").map((result) => result.title);

    expect(compact).toContain("Dr. Sana Ullah");
    expect(compact).toContain("Dr. Sanaullah");
    expect(spaced).toContain("Dr. Sana Ullah");
    expect(spaced).toContain("Dr. Sanaullah");
  });

  it("labels people with their role so same-named entries can be told apart", () => {
    const results = searchSiteContent("sanaullah");

    const chairman = results.find((result) => result.title === "Dr. Sana Ullah");
    const assistant = results.find((result) => result.title === "Dr. Sanaullah");

    expect(chairman?.role).toBe("Professor and Chairman");
    expect(assistant?.role).toBe("Assistant Professor");
  });
});
