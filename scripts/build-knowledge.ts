import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { DEPARTMENTS } from "../src/data/departments";
import { DEGREE_PROGRAMS } from "../src/data/apply-workflow";
import { ADMISSION_INFO, ADMISSION_NOTICES } from "../src/data/admissions";
import { ADMISSION_GUIDES } from "../src/data/admission-guides";
import { ADMINISTRATION_ENTRIES } from "../src/data/administration";
import { FACULTIES } from "../src/data/faculties";
import { PUBLIC_COLLEGES, PRIVATE_COLLEGES } from "../src/data/affiliated-colleges";
import { PARTNERS } from "../src/data/partners";
import { FAQS } from "../src/data/faqs";
import { FOUNDING_FACTS, HISTORY_MILESTONES, VICE_CHANCELLORS } from "../src/data/university-history";
import { STATS } from "../src/data/home";
import { QUICK_LINKS } from "../src/data/quick-links";
import { getDepartmentFees, formatFee } from "../src/data/department-fees";
import { PROGRAMS } from "../src/data/home";

const out: string[] = [];
const line = (s = "") => out.push(s);
const heading = (s: string) => {
  line("");
  line("=".repeat(80));
  line(s.toUpperCase());
  line("=".repeat(80));
};

const safe = (v: unknown): string =>
  v === null || v === undefined ? "" : String(v).replace(/\s+/g, " ").trim();

heading("UNIVERSITY OF SWAT — SITE KNOWLEDGE BASE");
line("Generated from the website's data files. Authoritative source for the AI assistant.");
line("Always prefer information here over general knowledge. If a fact is missing, say so and");
line("point the user to the relevant page or office.");

// ── Overview ────────────────────────────────────────────────────────────────
heading("UNIVERSITY OVERVIEW");
line("Name: University of Swat (UoS)");
line("Established: 2010 (formal existence 7 July 2010). Public-sector university in Swat Valley, KP, Pakistan.");
line("Motto: Aspiring for Quality Education with Relevance");
line("Vice Chancellor: Prof. Dr. Husnul Amin");
line("Recognition: Higher Education Commission (HEC) of Pakistan");
line("Campuses: Main Campus, Charbagh, Swat; Women Campus.");
line("Contact (general): University of Swat, Main Campus, Charbagh, District Swat, KP, Pakistan");
line("VC Office: +92-946-730510 | Admissions Office: +92-946-920809 | Registrar: +92-946-920814 | Controller of Examinations: +92-946-920831 | Women Campus: +92-946-920867 / 920868");
line("Website: this site");
line("Stats: " + STATS.counters.map((c) => `${c.label}: ${c.value}`).join("; "));

heading("FOUNDING FACTS");
for (const f of FOUNDING_FACTS) line(`- ${f.label}: ${f.value} (${f.note})`);
heading("HISTORY MILESTONES");
for (const m of HISTORY_MILESTONES) line(`- ${m.year}: ${m.title} — ${m.description}`);
heading("VICE CHANCELLORS");
for (const v of VICE_CHANCELLORS) line(`- ${v.name} (${v.period}) — ${v.role}${v.note ? ": " + v.note : ""}`);

// ── Faculties ───────────────────────────────────────────────────────────────
heading("FACULTIES AND DEPARTMENTS");
for (const f of FACULTIES) {
  line(`Faculty: ${f.name}`);
  for (const d of f.departments) line(`  - ${d.name} (id: ${d.id}) → ${d.href}`);
}

// ── Departments ─────────────────────────────────────────────────────────────
heading("DEPARTMENTS (DETAILED)");
for (const dept of DEPARTMENTS) {
  line("");
  line(`--- ${dept.name} (id: ${dept.id}) ---`);
  line(`Faculty: ${dept.faculty}`);
  line(`Page: ${dept.href}`);
  if (dept.sourceUrl) line(`Source: ${dept.sourceUrl}`);
  if (dept.description) line(`Description: ${safe(dept.description)}`);
  if (dept.vision) line(`Vision: ${safe(dept.vision)}`);
  if (dept.mission) line(`Mission: ${safe(dept.mission)}`);
  if (dept.objective) line(`Objective: ${safe(dept.objective)}`);
  if (dept.achievements?.length) {
    line("Achievements:");
    for (const a of dept.achievements) line(`  - ${safe(a)}`);
  }
  if (dept.labs?.length) {
    line("Labs:");
    for (const l of dept.labs) line(`  - ${l.name}: ${safe(l.description)}`);
  }
  if (dept.careerPaths?.length) {
    line("Career paths: " + dept.careerPaths.join("; "));
  }
  if (dept.admissionNotes?.length) {
    line("Admission notes:");
    for (const n of dept.admissionNotes) line(`  - ${safe(n)}`);
  }
  line("Programs:");
  for (const p of dept.programs) line(`  - ${p.name} (${p.level})`);
  if (dept.curriculum?.length) {
    line("Curriculum / schemes of study:");
    for (const c of dept.curriculum) line(`  - ${c.title}: ${c.url}`);
  }
  if (dept.facultyMembers?.length) {
    line("Faculty members:");
    for (const m of dept.facultyMembers) {
      let s = `  - ${m.name} — ${m.title}`;
      if (m.email) s += ` | email: ${m.email}`;
      if (m.officeLocation) s += ` | office: ${m.officeLocation}`;
      if (m.cvUrl) s += ` | CV: ${m.cvUrl}`;
      if (m.biography?.length) s += ` | bio: ${m.biography.map(safe).join(" ")}`;
      if (m.education?.length) s += ` | education: ${m.education.map((e) => `${e.degree} (${e.institution}${e.year ? ", " + e.year : ""})`).join("; ")}`;
      if (m.researchInterests?.length) s += ` | research: ${m.researchInterests.join(", ")}`;
      if (m.publications?.length) s += ` | publications: ${m.publications.map((p) => `${p.title}${p.journal ? " — " + p.journal : ""}${p.year ? " (" + p.year + ")" : ""}${p.url ? " " + p.url : ""}`).join("; ")}`;
      line(s);
    }
  }
  if (dept.contact) {
    line(`Contact: email ${dept.contact.email || "(see department page)"} | office: ${dept.contact.office || "(see department page)"}`);
  }
  // Fees
  try {
    const fees = getDepartmentFees(dept.id, dept.programs);
    if (fees.programs.length) {
      line("Fee structure (indicative):");
      for (const f of fees.programs) {
        line(`  - ${f.program}: admission ${formatFee(f.admissionFee)}, annual ${formatFee(f.annualFee)}, per semester ${formatFee(f.perSemesterFee)}`);
      }
      line(`  Note: ${fees.note}`);
    }
  } catch {}
}

// ── Programs (apply workflow) ───────────────────────────────────────────────
heading("DEGREE PROGRAMS (APPLY WORKFLOW)");
for (const p of DEGREE_PROGRAMS) {
  line(`- ${p.name} [${p.code}] | ${p.level} | ${p.faculty} | duration: ${p.duration} | eligibility: ${p.eligibility} | annual fee: PKR ${p.annualFee.toLocaleString()} | admission fee: PKR ${p.admissionFee.toLocaleString()}`);
}

// ── Admissions ──────────────────────────────────────────────────────────────
heading("ADMISSIONS INFORMATION");
for (const [key, info] of Object.entries(ADMISSION_INFO)) {
  line(`### ${info.title} (${key})`);
  line(`Intro: ${safe(info.intro)}`);
  for (const d of info.details) line(`  - ${safe(d)}`);
  if (info.links?.length) line(`  Links: ${info.links.map((l) => `${l.label} -> ${l.href}`).join("; ")}`);
}
heading("ADMISSION NOTICES");
for (const n of ADMISSION_NOTICES) {
  line(`- ${n.title} [${n.status}]: ${safe(n.detail)} → ${n.href}`);
}
heading("ADMISSION GUIDES");
for (const [key, g] of Object.entries(ADMISSION_GUIDES)) {
  line(`### ${g.title} (${key})`);
  line(`Intro: ${safe(g.intro)}`);
  line(`Official URL: ${g.officialUrl}`);
  for (const s of g.sections) {
    line(`  Section: ${s.heading}`);
    for (const b of s.bullets ?? []) line(`    - ${safe(b)}`);
    if (s.table) {
      line(`    Table: ${s.table.headings.join(" | ")}`);
      for (const r of s.table.rows) line(`      ${r.join(" | ")}`);
    }
  }
  if (g.links?.length) line(`  Links: ${g.links.map((l) => `${l.label} -> ${l.href}`).join("; ")}`);
}

// ── Administration ──────────────────────────────────────────────────────────
heading("ADMINISTRATION");
for (const e of ADMINISTRATION_ENTRIES) {
  line(`--- ${e.label} (${e.category}) ---`);
  line(`Slug: ${e.slug}`);
  line(`Summary: ${safe(e.summary)}`);
  if (e.responsibilities?.length) {
    line("Responsibilities:");
    for (const r of e.responsibilities) line(`  - ${safe(r)}`);
  }
  if (e.officer) line(`Officer: ${e.officer.name} — ${e.officer.title}${e.officer.email ? " | email: " + e.officer.email : ""}${e.officer.image ? " | image: " + e.officer.image : ""}`);
  if (e.staff?.length) line("Staff: " + e.staff.join("; "));
  if (e.message?.length) line("Message: " + e.message.map(safe).join(" "));
  if (e.contact) line(`Contact: email ${e.contact.email || "(n/a)"} | phone ${e.contact.phone || "(n/a)"}`);
}

// ── Application form guide ──────────────────────────────────────────────────
heading("ONLINE APPLICATION FORM (STEP-BY-STEP)");
line("The online application (/apply) has 6 steps. Use this to guide applicants.");
line("Step 1 — Personal & Guardian Information:");
line("  Fields: applicant full name (as per SSC), applicant CNIC/Form-B, date of birth, gender, district of domicile, blood group, applicant mobile, applicant email, permanent address, postal address, father's name, father's CNIC, father's mobile, guardian name, guardian relation, emergency contact, applicant photo (passport size, JPG/PNG, max 2MB).");
line("  Validation: name, father name, CNICs, DOB, gender, phone, permanent address required.");
line("Step 2 — Academic Qualifications:");
line("  FSc/HSSC: group (Pre-Medical, Pre-Engineering, ICS, General Science, FA, I.Com, DAE, A-Levels), board, passing year, roll number, total marks, obtained marks. SSC/Matric: board, passing year, roll number, total marks, obtained marks. Percentage is auto-calculated.");
line("  Validation: HSSC roll number and obtained marks, SSC roll number and obtained marks required.");
line("Step 3 — Program Selection & Quota:");
line("  Quota category: Open Merit, District Swat Quota, FATA/Merged Districts, Sports Quota, Disable Quota, Hafiz-e-Quran (+20 marks). Hafiz-e-Quran checkbox triggers oral verification by Department of Islamic Studies.");
line("  Primary (1st) program choice (searchable), optional 2nd preference. Shows eligibility + annual fee for selected program.");
line("Step 4 — Fee & Payment Proof:");
line("  Fee voucher: Challan No, processing fee (PKR 1,500) + prospectus (PKR 500) = PKR 2,000 total. Bank details: Treasurer University of Swat - Admissions Account, HBL Saidu Sharif Branch (code 0142), account 0010023489110028, IBAN PK36HABIB00010023489110028.");
line("  Payment channels: Bank branch deposit, Easypaisa, JazzCash, Online banking/1Bill. Required: payment channel, transaction ID/reference/scroll no., payment date, screenshot/receipt (max 5MB).");
line("Step 5 — Review & Declaration:");
line("  Review all sections; can edit. Must agree to solemn declaration (accuracy) and terms (abide by statutes).");
line("Step 6 — Submission:");
line("  Generates Application ID (UOS-ADM-YYYY-XXXXXX), timestamp, printable docket. Next steps: merit list (Sep 05, 2026), document verification with originals, Hafiz-e-Quran test (Sep 07, 2026).");

// ── Affiliated colleges ─────────────────────────────────────────────────────
heading("AFFILIATED COLLEGES");
line("Public sector:");
for (const c of PUBLIC_COLLEGES) {
  line(`- ${c.name} (${c.district}, ${c.sector}) — since ${c.since}${c.location ? ", " + c.location : ""} — programmes: ${c.programmes.join(", ")}`);
}
line("Private sector:");
for (const c of PRIVATE_COLLEGES) {
  line(`- ${c.name} (${c.district}, ${c.sector}) — since ${c.since}${c.location ? ", " + c.location : ""} — programmes: ${c.programmes.join(", ")}`);
}

// ── Partners ────────────────────────────────────────────────────────────────
heading("PARTNERS AND MOUS");
for (const p of PARTNERS) {
  line(`- ${p.name} [${p.category}] since ${p.since}: ${safe(p.detail)} (source: ${p.source})`);
}

// ── FAQs ────────────────────────────────────────────────────────────────────
heading("FREQUENTLY ASKED QUESTIONS");
const faqItems = Array.isArray(FAQS) ? FAQS : FAQS.items ?? [];
for (const f of faqItems) {
  line(`Q: ${safe(f.question)}`);
  line(`A: ${safe(f.answer)}`);
  if (f.category) line(`Category: ${f.category}`);
}

// ── Quick links ─────────────────────────────────────────────────────────────
heading("SITE PAGES (A-Z QUICK LINKS)");
for (const q of QUICK_LINKS) {
  line(`- ${q.label} → ${q.href} (${q.category}): ${safe(q.description)}`);
}

// ── Fees ────────────────────────────────────────────────────────────────────
heading("FEE STRUCTURE (INDICATIVE)");
line("All amounts in PKR. Confirm with Treasurer's Office / Directorate of Admissions.");
const feeDepts = new Set(DEPARTMENTS.map((d) => d.id));
for (const dept of DEPARTMENTS) {
  try {
    const fees = getDepartmentFees(dept.id, dept.programs);
    if (!fees.programs.length) continue;
    line(`--- ${dept.name} ---`);
    for (const f of fees.programs) {
      line(`  ${f.program}: admission ${formatFee(f.admissionFee)}, annual ${formatFee(f.annualFee)}, per semester ${formatFee(f.perSemesterFee)}`);
    }
  } catch {}
}

writeFileSync(resolve(process.cwd(), "public/site-knowledge.txt"), out.join("\n"), "utf8");
console.log("Wrote public/site-knowledge.txt —", out.length, "lines");
