import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ADMINISTRATION_ENTRIES } from "@/data/administration";
import {
  DEPARTMENTS,
  getAllPrograms,
  getDepartmentById,
  getFacultyMember,
  slugifyFacultyName,
} from "@/data/departments";
import {
  PRO_VICE_CHANCELLORS,
  REGISTRARS,
  VICE_CHANCELLORS,
} from "@/data/university-history";
import { VC_MESSAGE } from "@/data/home";
import { getSearchIndex, searchSiteContent } from "./site-search";

const APP_DIR = path.join(process.cwd(), "src", "app");

/** Collect every route defined by a page.tsx under src/app. */
function collectRoutes(dir: string, base: string[] = []): string[][] {
  const routes: string[][] = [];
  if (fs.existsSync(path.join(dir, "page.tsx"))) routes.push(base);
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("_") || entry.name.startsWith("@") || entry.name === "api") continue;
    const child = path.join(dir, entry.name);
    if (entry.name.startsWith("(") && entry.name.endsWith(")")) {
      routes.push(...collectRoutes(child, base));
    } else {
      routes.push(...collectRoutes(child, [...base, entry.name]));
    }
  }
  return routes;
}

const ROUTES = collectRoutes(APP_DIR);

function routeExists(urlPath: string): boolean {
  const segments = urlPath.split("/").filter(Boolean);
  return ROUTES.some(
    (route) =>
      route.length === segments.length &&
      route.every((segment, i) => segment.startsWith("[") || segment === segments[i])
  );
}

function pageSourceFor(urlPath: string): string {
  const segments = urlPath.split("/").filter(Boolean);
  const route = ROUTES.find(
    (r) =>
      r.length === segments.length &&
      r.every((segment, i) => segment.startsWith("[") || segment === segments[i])
  );
  if (!route) return "";
  return fs.readFileSync(path.join(APP_DIR, ...route, "page.tsx"), "utf8");
}

const INDEX = getSearchIndex();

describe("search index link audit", () => {
  it("has entries to audit", () => {
    expect(INDEX.length).toBeGreaterThan(200);
  });

  it("every indexed href resolves to a real route", () => {
    const broken = INDEX.filter((entry) => {
      if (/^(https?:)?\/\//i.test(entry.href)) return false; // external links are intentional
      const [urlPath] = entry.href.split("#");
      return !routeExists(urlPath);
    }).map((entry) => `${entry.title} -> ${entry.href}`);
    expect(broken).toEqual([]);
  });

  it("every hash anchor exists on its target page", () => {
    const broken = INDEX.filter((entry) => {
      if (/^(https?:)?\/\//i.test(entry.href)) return false;
      const [urlPath, hash] = entry.href.split("#");
      if (!hash) return false;
      const source = pageSourceFor(urlPath);
      return !source.includes(`id="${hash}"`) && !source.includes(`id='${hash}'`);
    }).map((entry) => `${entry.title} -> ${entry.href}`);
    expect(broken).toEqual([]);
  });

  it("every faculty result resolves to a profile that shows that person", () => {
    const broken: string[] = [];
    for (const entry of INDEX) {
      if (entry.category !== "Faculty" || !entry.href.startsWith("/faculty/")) continue;
      const [, , departmentId, memberSlug] = entry.href.split("/");
      const profile = getFacultyMember(departmentId, memberSlug);
      if (!profile) {
        broken.push(`${entry.title} -> ${entry.href} (no such profile)`);
        continue;
      }
      if (profile.member.name !== entry.title) {
        broken.push(`${entry.title} -> ${entry.href} (page shows ${profile.member.name})`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("no department has two faculty members that collapse to the same profile slug", () => {
    const collisions: string[] = [];
    for (const department of DEPARTMENTS) {
      const seen = new Map<string, string>();
      for (const member of department.facultyMembers) {
        const slug = slugifyFacultyName(member.name);
        const existing = seen.get(slug);
        if (existing && existing !== member.name) {
          collisions.push(`${department.id}: "${existing}" and "${member.name}" -> ${slug}`);
        }
        seen.set(slug, member.name);
      }
    }
    expect(collisions).toEqual([]);
  });

  it("every administration result resolves to an entry that shows that person or office", () => {
    const broken: string[] = [];
    for (const entry of INDEX) {
      if (entry.category !== "Administration" || !entry.href.startsWith("/administration/")) continue;
      const slug = entry.href.replace("/administration/", "");
      const record = ADMINISTRATION_ENTRIES.find((item) => item.slug === slug);
      if (!record) {
        broken.push(`${entry.title} -> ${entry.href} (no such office)`);
        continue;
      }
      const officerName = record.officer?.name;
      const showsTitle =
        record.label === entry.title || (officerName !== undefined && officerName === entry.title);
      if (!showsTitle) {
        broken.push(`${entry.title} -> ${entry.href} (page shows "${record.label}")`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("every leadership result points at a page that lists that person", () => {
    const leadershipNames = new Set(
      [
        ...VICE_CHANCELLORS.map((vc) => vc.name),
        ...PRO_VICE_CHANCELLORS,
        ...REGISTRARS.map((registrar) => registrar.name),
      ].map((name) => name.toLowerCase())
    );
    const broken: string[] = [];
    for (const entry of INDEX) {
      if (entry.category !== "Leadership") continue;
      if (entry.href === "/leadership") {
        if (entry.title !== VC_MESSAGE.name) {
          broken.push(`${entry.title} -> /leadership (page only shows ${VC_MESSAGE.name})`);
        }
      } else if (entry.href.startsWith("/history")) {
        if (!leadershipNames.has(entry.title.toLowerCase())) {
          broken.push(`${entry.title} -> ${entry.href} (not in any leadership list)`);
        }
      } else if (entry.href === "/vice-chancellor") {
        // The VC message page renders VC_MESSAGE — fine.
      } else {
        broken.push(`${entry.title} -> ${entry.href} (unexpected leadership link)`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("every department result resolves to that department's page", () => {
    const broken: string[] = [];
    for (const entry of INDEX) {
      if (entry.category !== "Department") continue;
      const slug = entry.href.replace("/department/", "");
      const department = getDepartmentById(slug);
      if (!department) broken.push(`${entry.title} -> ${entry.href} (no such department)`);
      else if (department.name !== entry.title) {
        broken.push(`${entry.title} -> ${entry.href} (page shows ${department.name})`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("no two differently named programs collapse to the same slug", () => {
    const bySlug = new Map<string, Set<string>>();
    for (const program of getAllPrograms()) {
      if (!bySlug.has(program.slug)) bySlug.set(program.slug, new Set());
      bySlug.get(program.slug)!.add(program.name);
    }
    const collisions = Array.from(bySlug.entries())
      .filter(([, names]) => names.size > 1)
      .map(([slug, names]) => `${slug}: ${Array.from(names).join(" / ")}`);
    expect(collisions).toEqual([]);
  });
});

describe("keyword sweep", () => {
  it("every indexed title, searched as a keyword, finds its own entry", () => {
    const misses: string[] = [];
    for (const entry of INDEX) {
      const results = searchSiteContent(entry.title);
      const found = results.some(
        (result) => result.title === entry.title && result.href === entry.href
      );
      if (!found) misses.push(`${entry.title} -> ${entry.href}`);
    }
    expect(misses).toEqual([]);
  }, 120_000);

  it("common user keywords return relevant top results", () => {
    const expectations: { keyword: string; topIncludes: RegExp }[] = [
      { keyword: "admissions", topIncludes: /admission/i },
      { keyword: "fee structure", topIncludes: /fee/i },
      { keyword: "computer science", topIncludes: /computer science/i },
      { keyword: "library", topIncludes: /library/i },
      { keyword: "vice chancellor", topIncludes: /vice chancellor|husnul amin/i },
      { keyword: "registrar", topIncludes: /registrar/i },
      { keyword: "treasurer", topIncludes: /treasurer|mahboob/i },
      { keyword: "zoology", topIncludes: /zoology/i },
      { keyword: "physics", topIncludes: /physics/i },
      { keyword: "chemistry", topIncludes: /chemistry/i },
      { keyword: "mathematics", topIncludes: /mathematics/i },
      { keyword: "botany", topIncludes: /botany/i },
      { keyword: "scholarships", topIncludes: /scholarship/i },
      { keyword: "examinations", topIncludes: /examination/i },
      { keyword: "contact", topIncludes: /contact/i },
      { keyword: "careers", topIncludes: /career/i },
      { keyword: "tenders", topIncludes: /tender/i },
      { keyword: "alumni", topIncludes: /alumni/i },
      { keyword: "complaints", topIncludes: /complaint/i },
      { keyword: "leadership", topIncludes: /leadership/i },
      { keyword: "news", topIncludes: /news/i },
      { keyword: "student login", topIncludes: /login|cms/i },
      { keyword: "fee", topIncludes: /fee/i },
      { keyword: "apply", topIncludes: /apply|admission/i },
      { keyword: "privacy policy", topIncludes: /privacy/i },
      { keyword: "whisper map", topIncludes: /whisper/i },
      { keyword: "gallery", topIncludes: /gallery/i },
      { keyword: "experts", topIncludes: /expert/i },
      { keyword: "laboratories", topIncludes: /laborator/i },
      { keyword: "scholarship", topIncludes: /scholarship/i },
      { keyword: "merit list", topIncludes: /merit/i },
      { keyword: "transcript", topIncludes: /transcript/i },
    ];
    const failures = expectations
      .filter(({ keyword, topIncludes }) => {
        const [top] = searchSiteContent(keyword);
        return !top || !topIncludes.test(`${top.title} ${top.description}`);
      })
      .map(({ keyword }) => {
        const [top] = searchSiteContent(keyword);
        return `${keyword} -> ${top ? `${top.title} (${top.href})` : "no results"}`;
      });
    expect(failures).toEqual([]);
  });
});
