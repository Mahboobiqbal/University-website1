import { ADMINISTRATION_ENTRIES } from "@/data/administration";
import {
  ADMISSION_CAMPUSES,
  ADMISSION_INFO,
  ADMISSION_NOTICES,
} from "@/data/admissions";
import { ADMISSION_CATEGORIES } from "@/data/admission-portal";
import { COMPLAINT_CATEGORIES, COMPLAINT_RECIPIENTS } from "@/data/complaints";
import { DEPARTMENTS, getAllPrograms, slugifyFacultyName } from "@/data/departments";
import { getDepartmentFees } from "@/data/department-fees";
import { FACULTIES } from "@/data/faculties";
import { DEGREE_PROGRAMS } from "@/data/apply-workflow";
import { ADMISSION_GUIDES } from "@/data/admission-guides";
import {
  ABOUT,
  ANNOUNCEMENTS,
  EVENTS,
  HERO,
  LIFE,
  NEWS,
  PROGRAMS,
  QUICK_ACCESS,
  RESEARCH,
  STATS,
  VC_MESSAGE,
} from "@/data/home";
import { NAVIGATION } from "@/data/navigation";
import {
  FOUNDING_FACTS,
  HISTORY_MILESTONES,
  PRO_VICE_CHANCELLORS,
  REGISTRARS,
  VICE_CHANCELLORS,
} from "@/data/university-history";
import { getProgramDetails } from "@/data/program-details";
import { stemQueryTerm } from "@/lib/search-query";

export interface SiteSearchResult {
  title: string;
  href: string;
  category: string;
  description: string;
  searchableText: string;
  role?: string;
}

/** Index entry with normalized text precomputed once at load. */
interface IndexedSearchResult extends SiteSearchResult {
  normalizedTitle: string;
  normalizedDescription: string;
  normalizedContent: string;
  compactTitle: string;
  compactDescription: string;
  compactContent: string;
  compactCombined: string;
}

interface SearchOptions {
  limit?: number;
}

const PAGE_INDEX = [
  { title: "Home", href: "/", category: "University", description: "University of Swat homepage and highlights." },
  { title: "About the University", href: "/about", category: "University", description: "University profile, mission, campuses, and affiliations." },
  { title: "Academics", href: "/academics", category: "Academics", description: "Academic faculties, departments, and study resources." },
  { title: "Admissions", href: "/admissions", category: "Admissions", description: "Admission notices, guidance, eligibility, and online application information." },
  { title: "Admission Process", href: "/admission-process", category: "Admissions", description: "Steps and guidance for applying to the University." },
  { title: "Campuses", href: "/campuses", category: "University", description: "Main Campus and Women Campus." },
  { title: "Careers", href: "/careers", category: "Careers", description: "Career opportunities and employment information." },
  { title: "Current Students", href: "/current-students", category: "Student Support", description: "Services, resources, and information for enrolled students." },
  { title: "Departments", href: "/departments", category: "Academics", description: "Browse the University's teaching departments." },
  { title: "Events", href: "/events", category: "Campus life", description: "University events, seminars, and activities." },
  { title: "Examinations", href: "/examinations", category: "Student Support", description: "Examination information, results, and student guidance." },
  { title: "Faculties", href: "/faculties", category: "Academics", description: "Faculties and their academic departments." },
  { title: "Fee Structure", href: "/fee-structure", category: "Admissions", description: "Programme tuition and fee information." },
  { title: "History and University Leadership", href: "/history", category: "University", description: "The University's history, milestones, and leadership." },
  { title: "Leadership", href: "/leadership", category: "University", description: "University leadership and governance." },
  { title: "Library", href: "/library", category: "Resources", description: "Central Library services, resources, and contacts." },
  { title: "Laboratories", href: "/laboratories", category: "Academics", description: "University laboratories and research facilities." },
  { title: "Newsroom", href: "/news", category: "News", description: "University news, announcements, and student stories." },
  { title: "Programs", href: "/programs", category: "Academics", description: "Undergraduate, postgraduate, and doctoral programmes." },
  { title: "Research and Innovation", href: "/research", category: "Research", description: "Research offices, innovation, and university projects." },
  { title: "Student Life", href: "/student-life", category: "Campus life", description: "Student services, campus life, and university resources." },
  { title: "Whisper Map", href: "/whisper-map", category: "Resources", description: "Interactive University Whisper Map guide for University of Swat locations." },
  { title: "Alumni", href: "/alumni", category: "Community", description: "Alumni resources and University of Swat Alumni Association." },
  { title: "Announcements", href: "/announcements", category: "News", description: "University announcements and notices." },
  { title: "Downloads", href: "/downloads", category: "Resources", description: "Forms, policies, curricula, and downloadable documents." },
  { title: "Eligibility", href: "/eligibility", category: "Admissions", description: "Admission eligibility and academic requirements." },
  { title: "Professional Development", href: "/professional-development", category: "Student Support", description: "Professional development opportunities and resources." },
  { title: "Tenders", href: "/tenders", category: "Announcements", description: "Procurement and tender notices." },
  { title: "Vice Chancellor's Message", href: "/vice-chancellor", category: "University", description: "Message from the Vice Chancellor of the University." },
  { title: "Submit a Complaint", href: "/complaints", category: "Student Support", description: "Send a complaint to the relevant University office." },
  { title: "Contact", href: "/contact", category: "University", description: "University contact details and campus location." },
  { title: "Apply Now", href: "/apply", category: "Admissions", description: "Online application form and programme selection." },
  { title: "Report a Website Issue", href: "/report-issue", category: "Support", description: "Report a broken link or technical issue on this website." },
  { title: "Event Gallery", href: "/event-gallery", category: "Campus life", description: "Photos and records from university activities." },
  { title: "Experts", href: "/experts", category: "Research", description: "Find University faculty and subject experts." },
  { title: "Decision Desk", href: "/decision-desk", category: "Resources", description: "University decision-making and information resources." },
  { title: "Gallery", href: "/gallery", category: "Campus life", description: "University campus and event media gallery." },
  { title: "Privacy Policy", href: "/privacy-policy", category: "University", description: "Privacy policy for the University of Swat website." },
  { title: "Cookies Policy", href: "/cookies-policy", category: "University", description: "Cookies policy for the University of Swat website." },
];

function collectSearchText(value: unknown, key = ""): string {
  if (["href", "url", "image", "src", "icon", "slug", "id"].includes(key.toLowerCase())) {
    return "";
  }
  if (typeof value === "string") {
    return /^https?:\/\//i.test(value) || value.startsWith("/") ? "" : value;
  }
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    return value.map((item) => collectSearchText(item)).filter(Boolean).join(" ");
  }
  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([childKey, childValue]) => collectSearchText(childValue, childKey))
      .filter(Boolean)
      .join(" ");
  }
  return "";
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    // Strip leading honorifics so "Mr. Mahboob Ur Rahman", "Dr. Amjad Ali" and
    // "Prof. Dr. Muhammad Qasim" compare equal to their bare names.
    .replace(/^(?:(?:mr|mrs|ms|miss|dr|prof)\s+)+/, "")
    .trim();
}

function createSearchIndex(): SiteSearchResult[] {
  const entries = new Map<string, SiteSearchResult>();
  const add = (
    title: string,
    href: string,
    category: string,
    description: string,
    content?: unknown,
    role?: string
  ) => {
    const key = `${href}|${title}`;
    const searchableText = collectSearchText(content);
    const existing = entries.get(key);
    if (existing) {
      existing.searchableText = `${existing.searchableText} ${description} ${searchableText}`.trim();
      return;
    }
    entries.set(key, {
      title,
      href,
      category,
      description,
      role,
      searchableText: `${title} ${description} ${searchableText}`.trim(),
    });
  };

  PAGE_INDEX.forEach((page) => add(page.title, page.href, page.category, page.description));

  const addNavigationLinks = (value: unknown, section = "University") => {
    if (Array.isArray(value)) {
      value.forEach((item) => addNavigationLinks(item, section));
      return;
    }
    if (!value || typeof value !== "object") return;
    const item = value as Record<string, unknown>;
    const heading = typeof item.heading === "string" ? item.heading : section;
    if (typeof item.label === "string" && typeof item.href === "string") {
      add(item.label, item.href, heading, `${item.label} at the University of Swat.`, item);
    }
    Object.entries(item).forEach(([key, child]) => {
      if (key !== "href" && key !== "label") addNavigationLinks(child, heading);
    });
  };
  addNavigationLinks(NAVIGATION.main);
  addNavigationLinks(NAVIGATION.topBar.links);
  addNavigationLinks(NAVIGATION.topBar.actions);

  DEPARTMENTS.forEach((department) => {
    add(
      department.name,
      department.href,
      "Department",
      `${department.faculty} faculty`,
      department
    );
    department.facultyMembers.forEach((member) => {
      add(
        member.name,
        `/faculty/${department.id}/${slugifyFacultyName(member.name)}`,
        "Faculty",
        `${member.title} in ${department.name}`,
        member,
        member.title
      );
    });
    const fees = getDepartmentFees(department.id, department.programs);
    fees.programs.forEach((fee) => {
      add(
        `${fee.program} fees`,
        "/fee-structure",
        "Fees",
        `${fee.level} fee details`,
        fee
      );
    });
  });

  FACULTIES.forEach((faculty) =>
    add(faculty.name, "/faculties", "Faculty", `${faculty.departments.length} departments`, faculty)
  );

  const allPrograms = getAllPrograms();
  allPrograms.forEach((program) => {
    const details = getProgramDetails(program);
    add(
      program.name,
      program.href,
      "Program",
      `${program.level} programme in ${program.departmentName}`,
      details
    );
  });
  DEGREE_PROGRAMS.forEach((program) => {
    const listedProgram = allPrograms.find(
      (item) => normalizeSearchText(item.name) === normalizeSearchText(program.name)
    );
    add(
      program.name,
      listedProgram?.href ?? "/programs",
      "Program",
      `${program.level}; ${program.duration}; annual fee PKR ${program.annualFee}`,
      program
    );
  });

  ADMINISTRATION_ENTRIES.forEach((entry) => {
    add(
      entry.label,
      `/administration/${entry.slug}`,
      "Administration",
      entry.summary,
      entry
    );

    // Also index the office holder by name so searching a person surfaces
    // their current role, not just a historical leadership listing.
    if (entry.officer) {
      const roleDescription =
        entry.officer.title === entry.label
          ? entry.officer.title
          : `${entry.officer.title} — ${entry.label}`;
      add(
        entry.officer.name,
        `/administration/${entry.slug}`,
        "Administration",
        roleDescription,
        entry.officer,
        entry.officer.title
      );
    }
  });

  Object.entries(ADMISSION_INFO).forEach(([topic, details]) => {
    add(
      details.title,
      `/admissions/information/${topic}`,
      "Admissions",
      details.intro,
      details
    );
  });
  Object.entries(ADMISSION_GUIDES).forEach(([slug, guide]) => {
    add(guide.title, `/admissions/guide/${slug}`, "Admissions Guide", guide.intro, guide);
  });
  ADMISSION_NOTICES.forEach((notice) =>
    add(notice.title, "/admissions", "Admission Notice", notice.detail, notice)
  );
  ADMISSION_CAMPUSES.forEach((campus) =>
    add(campus.name, "/campuses", "Campus", campus.description, campus)
  );
  ADMISSION_CATEGORIES.forEach((category) =>
    add(category.label, category.href, "Admissions", category.subtitle, category)
  );

  COMPLAINT_RECIPIENTS.forEach((recipient) =>
    add(recipient.label, "/complaints", "Student Support", recipient.description, recipient)
  );
  COMPLAINT_CATEGORIES.forEach((category) =>
    add(category.label, "/complaints", "Complaint Category", category.label, category)
  );

  FOUNDING_FACTS.forEach((fact) =>
    add(fact.label, "/history", "University History", `${fact.value}: ${fact.note}`, fact)
  );
  HISTORY_MILESTONES.forEach((milestone) =>
    add(milestone.title, "/history#timeline", "University History", milestone.description, milestone)
  );
  // /leadership only features the current Vice Chancellor; the historical
  // VC, Pro VC and Registrar records are listed on /history#vice-chancellors.
  const leadershipHref = (period: string) =>
    period.includes("present") ? "/leadership" : "/history#vice-chancellors";
  VICE_CHANCELLORS.forEach((leader) =>
    add(leader.name, leadershipHref(leader.period), "Leadership", leader.period, leader, leader.role)
  );
  PRO_VICE_CHANCELLORS.forEach((name) =>
    add(name, "/history#vice-chancellors", "Leadership", "Pro Vice Chancellor, University of Swat.", undefined, "Pro Vice Chancellor")
  );
  REGISTRARS.forEach((registrar) =>
    add(registrar.name, "/history#vice-chancellors", "Leadership", registrar.period, registrar, "Registrar")
  );

  [NEWS.featured, ...NEWS.list].forEach((item) =>
    add(item.title, item.href, "News", item.excerpt, item)
  );
  EVENTS.items.forEach((item) =>
    add(item.title, item.href, "Event", `${item.day} ${item.month} ${item.year}`, item)
  );
  Object.values(ANNOUNCEMENTS)
    .flat()
    .forEach((item) => {
      if (typeof item === "object" && item && "title" in item) {
        const notice = item as { title: string; date?: string; href?: string };
        add(notice.title, notice.href ?? "/announcements", "Announcement", notice.date ?? "", notice);
      }
    });

  [
    { title: "University Overview", href: "/about", category: "University", content: ABOUT },
    { title: "Hero and University Motto", href: "/", category: "University", content: HERO },
    { title: "Academic Programs", href: "/programs", category: "Academics", content: PROGRAMS },
    { title: "Research and Innovation", href: "/research", category: "Research", content: RESEARCH },
    { title: "University Statistics", href: "/about", category: "University", content: STATS },
    { title: "Student Life", href: "/student-life", category: "Campus life", content: LIFE },
    { title: "Vice Chancellor's Message", href: "/vice-chancellor", category: "Leadership", content: VC_MESSAGE },
    { title: "Quick Access Resources", href: "/current-students", category: "Resources", content: QUICK_ACCESS },
  ].forEach((page) => add(page.title, page.href, page.category, collectSearchText(page.content), page.content));

  return Array.from(entries.values());
}

function toIndexedResult(entry: SiteSearchResult): IndexedSearchResult {
  const normalizedTitle = normalizeSearchText(entry.title);
  const normalizedDescription = normalizeSearchText(entry.description);
  const normalizedContent = normalizeSearchText(entry.searchableText);
  const compactTitle = normalizedTitle.replace(/\s+/g, "");
  const compactDescription = normalizedDescription.replace(/\s+/g, "");
  const compactContent = normalizedContent.replace(/\s+/g, "");
  return {
    ...entry,
    normalizedTitle,
    normalizedDescription,
    normalizedContent,
    compactTitle,
    compactDescription,
    compactContent,
    compactCombined: `${compactTitle} ${compactDescription} ${compactContent}`.replace(/\s+/g, ""),
  };
}

const SEARCH_INDEX = createSearchIndex().map(toIndexedResult);

/** Bounded cache of recent query → results so repeat searches skip the scan. */
const searchResultCache = new Map<string, SiteSearchResult[]>();
const SEARCH_CACHE_LIMIT = 128;

/** Exposed for audit tests that verify every indexed link resolves correctly. */
export function getSearchIndex(): readonly SiteSearchResult[] {
  return SEARCH_INDEX;
}

export function searchSiteContent(query: string, options: SearchOptions = {}): SiteSearchResult[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  const cacheKey = `${normalizedQuery} ${options.limit ?? ""}`;
  const cached = searchResultCache.get(cacheKey);
  if (cached) return cached;

  // Strip whitespace for matching so "sanaullah" and "sana ullah" are treated
  // as the same name, while a partial word like "sana" still matches both.
  const terms = normalizedQuery.split(/\s+/).filter(Boolean).map(stemQueryTerm);
  const compactQuery = terms.join("");

  const matches = SEARCH_INDEX.flatMap((entry) => {
    if (!terms.every((term) => entry.compactCombined.includes(term))) return [];

    const score =
      (entry.compactTitle.includes(compactQuery) ? 1000 : 0) +
      terms.reduce(
        (total, term) =>
          total +
          (entry.compactTitle.includes(term) ? 100 : 0) +
          (entry.compactDescription.includes(term) ? 30 : 0) +
          (entry.compactContent.includes(term) ? 10 : 0),
        0
      );
    return [{ entry, score, title: entry.title }];
  })
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .map(({ entry }) => entry);

  const limited = options.limit ? matches.slice(0, options.limit) : matches;

  if (searchResultCache.size >= SEARCH_CACHE_LIMIT) {
    const oldest = searchResultCache.keys().next().value;
    if (oldest !== undefined) searchResultCache.delete(oldest);
  }
  searchResultCache.set(cacheKey, limited);

  return limited;
}
