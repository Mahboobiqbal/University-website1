export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface ChatResponse {
  reply: string;
  suggestions?: string[];
  source: "knowledge-base";
}

export interface LocalAnswer {
  reply: string;
  suggestions: string[];
  topic: string;
}

type Answer = { reply: string; suggestions: string[] };

type Topic = {
  id: string;
  /** High-confidence multi-word phrases (normalized: lowercase, no punctuation). */
  phrases?: string[];
  /** Single words or short phrases. */
  keywords: string[];
  answer: Answer;
};

/* -------------------------------------------------------------------------- */
/*  Matching helpers                                                           */
/* -------------------------------------------------------------------------- */

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Very light stemmer so "fees" matches "fee", "campuses" matches "campus". */
function stem(word: string): string {
  let w = word;
  if (w.endsWith("ies") && w.length > 4) w = `${w.slice(0, -3)}y`;
  if (w.endsWith("es") && w.length > 3) w = w.slice(0, -2);
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 2) w = w.slice(0, -1);
  return w;
}

function tokenize(text: string): Set<string> {
  return new Set(text.split(" ").filter(Boolean).map(stem));
}

function scoreTopic(topic: Topic, normalized: string, tokens: Set<string>): number {
  let score = 0;
  const counted = new Set<string>();

  for (const phrase of topic.phrases ?? []) {
    if (normalized.includes(phrase)) score += 6;
  }

  for (const keyword of topic.keywords) {
    if (keyword.includes(" ")) {
      if (normalized.includes(keyword)) score += 4;
      continue;
    }

    const key = stem(keyword);
    if (counted.has(key)) continue;
    if (tokens.has(key)) {
      counted.add(key);
      score += 2;
    }
  }

  return score;
}

/* -------------------------------------------------------------------------- */
/*  Knowledge base                                                            */
/* -------------------------------------------------------------------------- */

const GREETING: Answer = {
  reply: `**Welcome to the University of Swat Virtual Assistant!**

I can help you with admissions, degree programs, departments, fees, scholarships, campuses, examinations and university contacts.

- **[Admissions Guide](/admissions)**
- **[Browse Programs](/programs)**
- **[Departments Directory](/departments)**
- **[Fee Structure](/fee-structure)**
- **[Contact the University](/contact)**

What would you like to know?`,
  suggestions: [
    "How do I apply for admissions?",
    "What programs are offered?",
    "What is the fee structure?",
    "Where are the campuses located?",
  ],
};

const THANKS: Answer = {
  reply: `You're welcome! If you need anything else about the University of Swat, just ask.`,
  suggestions: ["How do I apply for admissions?", "Browse programs", "Contact the university"],
};

const GOODBYE: Answer = {
  reply: `Goodbye and best of luck with your studies! You can revisit me any time from the bottom-right of the page.`,
  suggestions: ["How do I apply for admissions?", "View announcements"],
};

const FALLBACK: Answer = {
  reply: `I can help you with information about the **University of Swat**:

- **Admissions**: applying, eligibility, documents, tests, merit lists
- **Academic Programs**: BS, BBA, LLB, MPhil/MS and PhD degrees
- **Departments & Faculties**: the academic structure of the university
- **Fees & Financial Aid**: fee structure, scholarships and payment guidance
- **Campuses & Facilities**: Main Campus (Charbagh) and Women Campus
- **Examinations**: date sheets, results, transcripts and degree issuance
- **University Contacts**: phone numbers, emails and offices

Please ask a specific question, or try one of the suggestions below.`,
  suggestions: [
    "How do I apply for admissions?",
    "What programs are offered?",
    "What is the fee structure?",
    "Where is the Main Campus?",
  ],
};

const TOPICS: Topic[] = [
  /* ---------------------------- Help / identity ---------------------------- */
  {
    id: "help",
    phrases: ["who are you", "what can you do"],
    keywords: ["help", "assist", "assistant", "bot", "chatbot", "guide"],
    answer: {
      reply: `### University of Swat Virtual Assistant

I am the university's information assistant. I can answer questions about:

- Admissions and the online application
- Degree programs and eligibility
- Departments, faculties and faculty members
- Fees, scholarships and financial aid
- Campuses, library and student life
- Examinations, results and transcripts
- Contact numbers and administrative offices

Ask me anything about the University of Swat, or pick a topic below.`,
      suggestions: [
        "How do I apply for admissions?",
        "What programs are offered?",
        "What is the fee structure?",
        "How can I contact the university?",
      ],
    },
  },

  /* ------------------------------- Admissions ------------------------------ */
  {
    id: "admissions",
    phrases: ["how to apply", "apply online", "admission form", "admission portal", "online application"],
    keywords: ["admission", "admissions", "apply", "application", "enroll", "enrol", "intake", "deadline", "last date"],
    answer: {
      reply: `### University of Swat Admissions Guide

Admissions open for **Fall** (major intake) and **Spring** semesters:

### 1. Study levels
- **Undergraduate (BS / BBA / LLB / BFA / BDes)**: at least 50% marks in Intermediate (HSSC, FA, FSc, ICS, I.Com) or equivalent.
- **MS/MPhil**: 16 years of education in a relevant field with minimum 2.5/4.0 CGPA (or 50% in the annual system) plus GAT (General) score.
- **PhD**: 18 years of education (MS/MPhil with thesis) with minimum 3.0/4.0 CGPA plus GAT (Subject) or the departmental test.

### 2. How to apply
1. Open the online portal at **/apply**.
2. Choose your campus (**Main Campus Charbagh** or **Women Campus**).
3. Upload your certificates, CNIC/B-Form and a passport-size photo.
4. Pay the processing fee through the generated challan.
5. Track test schedules, merit lists and interview dates in the portal.

### 3. Helpful links
- [Admissions Roadmap](/admissions)
- [How to Apply Step-by-Step](/admissions/guide/how-to-apply)
- [Fee Structure](/fee-structure)
- [Admission Quotas](/admissions/guide/admission-quota)`,
      suggestions: [
        "What are the admission eligibility requirements?",
        "What documents are required?",
        "When do admissions open?",
        "Contact the Admissions Office",
      ],
    },
  },
  {
    id: "admission-eligibility",
    phrases: ["eligibility criteria", "minimum marks", "who can apply"],
    keywords: ["eligibility", "eligible", "criteria", "requirement", "requirements", "percentage", "cgpa", "hssc", "fsc", "intermediate"],
    answer: {
      reply: `### Admission Eligibility

- **Undergraduate (BS, BBA, LLB, BFA, BDes)**: Intermediate (HSSC/FA/FSc/ICS/I.Com) or equivalent with at least **50% marks**. Some programs (e.g. Computing, Sciences) require specific subjects such as Mathematics.
- **MS/MPhil**: a relevant 16-year degree with minimum **2.5/4.0 CGPA** (or 50% in the annual system) and a **GAT (General)** score.
- **PhD**: a relevant MS/MPhil (with thesis) with minimum **3.0/4.0 CGPA**, plus GAT (Subject) or a departmental test.

Some departments set higher cut-offs or add interviews. Always check the department page and the official admission advertisement.

[Browse Programs](/programs) &middot; [Admissions Guide](/admissions) &middot; [Departments](/departments)`,
      suggestions: [
        "How do I apply for admissions?",
        "What documents are required?",
        "Is there an entry test?",
      ],
    },
  },
  {
    id: "admission-dates",
    phrases: ["admission dates", "last date to apply", "merit list"],
    keywords: ["date", "dates", "open", "opens", "schedule", "merit", "list", "interview"],
    answer: {
      reply: `### Admission Dates & Merit Lists

Admission schedules change every cycle, so I do not quote exact dates. The current advertisement, deadline, test dates and merit lists are published officially here:

- [Announcements](/announcements) &middot; [Admissions](/admissions) &middot; [Apply Online](/apply)

Typically the cycle runs:

1. Admission advertisement and online form
2. Entry test / departmental test
3. Merit list and interview
4. Fee deposit and confirmation

Check the portal regularly, and contact the Admissions Office (**+92-946-920809**) for confirmation.`,
      suggestions: [
        "How do I apply for admissions?",
        "What are the admission eligibility requirements?",
        "How is merit calculated?",
      ],
    },
  },
  {
    id: "admission-documents",
    phrases: ["documents required", "required documents"],
    keywords: ["document", "documents", "certificate", "dnic", "cnic", "b form", "photo", "photograph", "challan", "upload"],
    answer: {
      reply: `### Documents Usually Required

Prepare clear scanned copies of:

- Matric and Intermediate certificates and result cards (DMC)
- Bachelor's / Master's degree and transcript (for MS/MPhil and PhD)
- CNIC or B-Form (for applicants under 18)
- Recent passport-size photograph
- Domicile certificate where required
- Entry test / GAT score card when applicable
- Paid fee challan receipt

The online portal at [/apply](/apply) lists the exact documents for your selected program. Keep originals for verification at interview time.

[Admissions Guide](/admissions) &middot; [Downloads](/downloads)`,
      suggestions: [
        "How do I apply for admissions?",
        "What is the admission fee?",
        "Is there an entry test?",
      ],
    },
  },
  {
    id: "admission-test",
    phrases: ["entry test", "admission test", "merit calculation", "how is merit"],
    keywords: ["test", "gat", "interview", "merit", "calculated", "calculation", "weightage"],
    answer: {
      reply: `### Entry Test & Merit

- **Undergraduate**: merit is normally based on Intermediate marks, the university entry test (where required) and any program-specific requirements.
- **MS/MPhil**: previous degree marks/CGPA, GAT (General) score and, in some departments, an interview or departmental test.
- **PhD**: MS/MPhil record, GAT (Subject) or departmental test and interview.

Exact weightages are announced each cycle in the admission advertisement.

- [Admissions](/admissions) &middot; [Test Subjects](/admissions/information/test-subjects) &middot; [Admissions Guide Topics](/admissions/information/how-to-apply)

Contact the Admissions Office on **+92-946-920809** for the current formula.`,
      suggestions: [
        "What are the admission eligibility requirements?",
        "When do admissions open?",
        "How do I apply for admissions?",
      ],
    },
  },
  {
    id: "admission-quota",
    phrases: ["reserved seats", "quota seats"],
    keywords: ["quota", "quotas", "reserved", "seat", "seats", "disability", "sports", "hafiz", "minority"],
    answer: {
      reply: `### Admission Quotas & Reserved Seats

The university reserves seats under government and university rules (for example merit, regional/domicile, disabled, sports, Hafiz-e-Quran and other categories where notified). Quotas and seat counts are listed in each admission advertisement.

- [Admission Quota Guide](/admissions/guide/admission-quota)
- [Admissions](/admissions)

Confirm your category with the Admissions Office before applying.`,
      suggestions: [
        "How do I apply for admissions?",
        "What are the admission eligibility requirements?",
      ],
    },
  },

  /* -------------------------------- Programs ------------------------------- */
  {
    id: "programs",
    phrases: ["degree programs", "programs offered", "what programs"],
    keywords: ["program", "programs", "degree", "degrees", "course", "courses", "major", "bachelor", "master", "mphil", "phd", "study"],
    answer: {
      reply: `### Academic Programs

The university offers a broad portfolio of programs across **6 faculties** and **22+ departments**, at three levels:

- **Undergraduate**: BS, BBA (Hons), BA LL.B (Law), BFA and BDes (Hunerkada), B.Ed, and allied-health degrees such as MLT and Radiography.
- **MS/MPhil**: computing, physics, chemistry, botany, zoology, environmental sciences, mathematics, economics, English, Islamic Studies, education, management sciences and more.
- **PhD**: sciences, social sciences, education, Islamic studies and management.

Popular undergraduate families include Computing (CS, Software Engineering, IT, AI, Data Science), Sciences (Physics, Chemistry, Botany, Zoology, Mathematics, Statistics, Geology), Humanities (English, Islamic Studies, Pashto, Urdu), Social Sciences (Economics, Sociology, Psychology, Media, Pakistan Studies), Management (BBA, Accounting & Finance, Digital Marketing), Law, Tourism, Agriculture/Forestry and Allied Health.

- [Browse All Programs](/programs)
- [Departments & Faculties](/departments)
- [How to Apply](/apply)`,
      suggestions: [
        "Show me undergraduate programs",
        "Tell me about MS/MPhil programs",
        "Tell me about PhD programs",
        "What programs are in the Computer department?",
      ],
    },
  },
  {
    id: "programs-undergraduate",
    phrases: ["undergraduate programs", "bs programs", "bachelor programs"],
    keywords: ["undergraduate", "bs", "bachelor", "bachelors", "bshons", "bba", "llb"],
    answer: {
      reply: `### Undergraduate Programs (4–5 years)

- **Computing**: BS Computer Science, BS Software Engineering, BS Information Technology, BS Artificial Intelligence, BS Data Science
- **Sciences**: BS Physics, Chemistry, Botany, Zoology, Mathematics, Statistics, Geology, Environmental Sciences, Biotechnology, Microbiology, Genetics, Forensic Sciences, Forestry
- **Humanities & Languages**: BS English, Islamic Studies, Pashto, Urdu
- **Social Sciences & Management**: BBA (Hons), BS Economics, Development Studies, Sociology, Psychology, Media & Communication, Pakistan Studies, Tourism & Hospitality, Culinary Arts, Accounting & Finance, Digital Marketing, Business Analytics, Islamic Banking & Finance
- **Law**: BA LL.B (5 years)
- **Education**: B.Ed (Hons)
- **Art & Design**: BFA, BDes (Hunerkada)
- **Allied Health**: BS Medical Laboratory Technology, BS Dental Technology, BS Radiography & Imaging Technology

Eligibility is usually Intermediate or equivalent with at least 50% marks (program-specific requirements apply).

[Browse Programs](/programs) &middot; [Apply](/apply)`,
      suggestions: [
        "What are the admission eligibility requirements?",
        "Tell me about BS Computer Science",
        "What is the fee structure?",
      ],
    },
  },
  {
    id: "program-computing",
    phrases: ["computer science", "software engineering", "information technology", "data science", "artificial intelligence"],
    keywords: ["computer", "computing", "software", "cs", "it", "ai", "programming"],
    answer: {
      reply: `### Department of Computer and Software Technology

One of the university's most active departments, with modern computer labs and research groups.

- **BS Computer Science** – 4 years
- **BS Software Engineering** – 4 years
- **BS Information Technology** – 4 years
- **BS Artificial Intelligence** – 4 years
- **BS Data Science** – 4 years
- **MS Computer Science** and **PhD Computer Science**

**BS eligibility**: Intermediate (FSc Pre-Engineering, ICS or equivalent with Mathematics) with at least 50% marks.

[Department Page](/department/computer-software-technology) &middot; [All Programs](/programs)`,
      suggestions: [
        "How do I apply for admissions?",
        "What is the fee structure?",
        "Show me other science programs",
      ],
    },
  },
  {
    id: "program-business",
    phrases: ["business administration", "management sciences"],
    keywords: ["bba", "business", "management", "commerce", "marketing", "finance", "accounting", "banking"],
    answer: {
      reply: `### Management & Commerce Programs

Offered by the Department of Management & Commerce:

- **BBA (Hons)** – 4 years
- **BS Accounting & Finance**
- **BS Digital Marketing**
- **BS Business Analytics**
- **BS Islamic Banking & Finance**
- **MS Management Sciences**
- **PhD Management Sciences**

Eligibility for undergraduate intake is Intermediate (or equivalent) with at least 50% marks; mathematics background is helpful for analytics and finance.

[Management & Commerce Department](/department/management-commerce) &middot; [Programs](/programs)`,
      suggestions: [
        "What are the admission eligibility requirements?",
        "What is the fee structure?",
        "How do I apply for admissions?",
      ],
    },
  },
  {
    id: "program-law",
    phrases: ["law program", "llb", "law and sharia"],
    keywords: ["law", "llb", "shariah", "sharia", "legal", "jurisprudence"],
    answer: {
      reply: `### Law & Shari'a

The Department of Law & Shari'a offers the **BA LL.B (Law & Shari'a)** – a 5-year undergraduate degree combining modern law with Islamic jurisprudence (Quran, Hadith, Fiqh).

- Eligibility: Intermediate or equivalent with at least 50% marks.
- The department also publishes an approved curriculum and objectives on its page.

[Law & Shari'a Department](/department/law-shariah) &middot; [Apply](/apply) &middot; [Programs](/programs)`,
      suggestions: [
        "What are the admission eligibility requirements?",
        "What is the fee structure?",
        "How do I apply for admissions?",
      ],
    },
  },
  {
    id: "program-art",
    phrases: ["fine arts", "huner kada", "huner-kada", "bachelor of design"],
    keywords: ["art", "arts", "bfa", "bdes", "design", "hunerkada", "creative", "artist", "culture"],
    answer: {
      reply: `### Hunerkada – Art & Culture

Hunerkada is the university's Centre of Excellence for Art & Culture:

- **Bachelor of Fine Arts (BFA)** – 4 years
- **Bachelor of Design (BDes)** – 4 years

The centre develops creative practice, studio skills and cultural engagement, guided by artists and design professionals.

[Hunerkada Department](/department/hunerkada) &middot; [Apply](/apply) &middot; [Programs](/programs)`,
      suggestions: [
        "What are the admission eligibility requirements?",
        "How do I apply for admissions?",
        "What is the fee structure?",
      ],
    },
  },
  {
    id: "programs-postgraduate",
    phrases: ["ms programs", "mphil programs", "master programs"],
    keywords: ["ms", "mphil", "m phil", "master", "masters", "postgraduate", "m.sc", "msc"],
    answer: {
      reply: `### MS/MPhil Programs (2 years)

Postgraduate study is offered across many departments, including:

- Computer Science, Physics, Chemistry, Botany, Zoology, Environmental Sciences, Mathematics, Biotechnology, Microbiology
- Economics, English (Linguistics), Islamic Studies, Arabic Studies, Education, Management Sciences, Media & Communication Studies

**Eligibility**: a relevant 16-year degree with at least 2.5/4.0 CGPA (or 50% marks), plus GAT (General) or the test required by the department.

[Programs](/programs) &middot; [Departments](/departments) &middot; [Admissions](/admissions)`,
      suggestions: [
        "Tell me about PhD programs",
        "What are the admission eligibility requirements?",
        "What is the fee structure?",
      ],
    },
  },
  {
    id: "programs-phd",
    phrases: ["phd programs", "doctoral programs", "doctorate"],
    keywords: ["phd", "doctorate", "doctoral"],
    answer: {
      reply: `### PhD Programs

The university offers PhD study in several departments, including Computer Science, Physics, Chemistry, Botany, Zoology, Environmental Sciences, Mathematics, Islamic Studies, Education, Management Sciences, Sociology and Biotechnology/Microbiology.

**Eligibility**: a relevant MS/MPhil with thesis and at least **3.0/4.0 CGPA**, passing the GAT (Subject) or departmental test and an interview.

[Browse Programs](/programs) &middot; [Research & ORIC](/research) &middot; [Admissions](/admissions)`,
      suggestions: [
        "Tell me about MS/MPhil programs",
        "What scholarships are available?",
        "Contact the research office",
      ],
    },
  },
  {
    id: "semester-system",
    phrases: ["credit hours", "semester system", "gpa"],
    keywords: ["semester", "credit", "hours", "gpa", "cgpa", "examination", "exam"],
    answer: {
      reply: `### Semester System & Credit Hours

The university follows the **semester system** (typically 2 semesters a year, 4 years for a bachelor's degree = 8 semesters). Courses carry credit hours, and performance is measured by GPA/CGPA on a 4.0 scale.

- Semester schedules and date sheets: [Examinations](/examinations)
- Results and transcripts: Controller of Examinations office
- Academic calendar: [Events](/events)`,
      suggestions: [
        "How do I get my transcript?",
        "Where can I see exam results?",
        "Contact the examinations office",
      ],
    },
  },

  /* ---------------------------- Departments/Faculty ------------------------ */
  {
    id: "departments",
    phrases: ["departments list", "list of departments", "faculties of the university"],
    keywords: ["department", "departments", "faculty", "faculties", "teacher", "teachers", "professor", "professors", "hod", "chairman"],
    answer: {
      reply: `### Faculties & Departments

The university has **6 academic faculties**:

- **Religious, Languages, Humanities & Legal Studies** – English & Foreign Languages, Islamic & Arabic Studies, Pashto & Local Languages, Law & Shari'a, Urdu
- **Physical, Numerical & Computational Sciences** – Physics, Computer & Software Technology, Mathematics & Statistics, Geology
- **Management, Art & Social Sciences** – Economics & Development Studies, Archaeology, Tourism & Hospitality, Management & Commerce, Pakistan Studies, Media & Communication Studies, Social & Gender Studies, Psychological Studies, Education & Staff Training
- **Biological & Chemical Sciences** – Environmental Sciences, Chemistry, Zoology, Agricultural Sciences & Forestry, Botany, Biotechnology/Genetics/Forensic/Microbiology
- **Allied Health Sciences**
- **Hunerkada (Centre of Excellence for Art & Culture)**

[Departments Directory](/departments) &middot; [Faculties](/faculties)`,
      suggestions: [
        "Show me the Computer department",
        "Where is the Main Campus?",
        "How do I contact a department?",
      ],
    },
  },
  {
    id: "faculty-members",
    phrases: ["faculty members", "teaching staff", "find a teacher"],
    keywords: ["members", "staff", "lecturer", "lecturers", "prof", "dr", "director", "dean"],
    answer: {
      reply: `### Faculty Members

Each department page lists its faculty with designations, and many members have profile pages with email and CV details.

- [Departments Directory](/departments)
- [Faculties](/faculties)
- Or open any department page and choose a faculty member.

For official correspondence, use the email addresses published on the department or faculty page.`,
      suggestions: [
        "List the departments",
        "Contact the university",
        "How do I apply for admissions?",
      ],
    },
  },

  /* ---------------------------------- Fees --------------------------------- */
  {
    id: "fees",
    phrases: ["fee structure", "semester fee", "admission fee", "how much is the fee", "fee per semester"],
    keywords: ["fee", "fees", "dues", "tuition", "cost", "challan", "payment", "pay", "refund", "installment", "installments"],
    answer: {
      reply: `### Tuition Fees & Scholarships

The university is a public-sector institution with an affordable fee structure. Amounts differ by program and are updated each cycle.

- **Official fee schedule & searchable list**: [/fee-structure](/fee-structure)
- **Payment**: through the bank challan generated for your admission
- **Installments / refunds**: governed by the university's fee rules; ask the Finance office

### Financial Aid
The **University Advancement & Financial Aid Office** coordinates scholarships and support, including HEC need-based schemes, merit awards and university loan/assistance programs. Eligibility and deadlines are announced officially.

Always confirm the current fee amount and scholarship deadlines before paying or applying.

[Fee Structure](/fee-structure) &middot; [Scholarships Guide](/admissions/information/scholarships) &middot; [Contact](/contact)`,
      suggestions: [
        "What scholarships are available?",
        "How do I apply for admissions?",
        "Contact the Finance office",
      ],
    },
  },
  {
    id: "scholarships",
    phrases: ["scholarships available", "financial aid", "need based scholarship", "merit scholarship"],
    keywords: ["scholarship", "scholarships", "aid", "financial", "loan", "laptop", "hecs", "stipend", "funding"],
    answer: {
      reply: `### Scholarships & Financial Aid

Financial support is coordinated by the **University Advancement & Financial Aid Office**. Depending on the cycle, students may apply for:

- HEC need-based scholarships
- Merit-based awards
- University loan / assistance schemes
- Laptop schemes and other government programs where announced

Eligibility, forms and deadlines are announced officially:

- [Scholarships & Financial Aid Guide](/admissions/information/scholarships)
- [Announcements](/announcements)
- [Contact the university](/contact)`,
      suggestions: [
        "What is the fee structure?",
        "How do I apply for admissions?",
        "View announcements",
      ],
    },
  },

  /* -------------------------------- Campuses ------------------------------- */
  {
    id: "campuses",
    phrases: ["where is the university", "main campus", "women campus", "university location"],
    keywords: ["campus", "campuses", "location", "located", "address", "charbagh", "swat", "where", "map", "directions"],
    answer: {
      reply: `### Campuses & Location

1. **Main Campus – Charbagh, Swat**
   Main G.T. Road, Charbagh, District Swat, Khyber Pakhtunkhwa. Houses administration, the central library and most teaching departments.

2. **Women Campus**
   A dedicated campus for women's education, with its own programs and offices.

- [Campuses & Facilities](/campuses)
- [Main Campus](/campuses/main)
- [Women Campus](/campuses/women)
- [Campus Map](/campus-map)`,
      suggestions: [
        "What departments are at the Main Campus?",
        "Is hostel or transport available?",
        "Contact the university",
      ],
    },
  },
  {
    id: "facilities",
    phrases: ["hostel facility", "transport service", "student facilities"],
    keywords: ["hostel", "transport", "bus", "cafeteria", "canteen", "sports", "gym", "medical", "wifi", "internet", "facility", "facilities", "parking"],
    answer: {
      reply: `### Student Facilities

- **Library**: print and digital collections, HEC National Digital Library access – [/library](/library)
- **Labs & ICT**: departmental computer and science laboratories
- **Sports & societies**: through Student Life – [/student-life](/student-life)
- **Hostel & transport**: availability changes, so contact the relevant office for the current service

The campus pages list current facilities:

- [Campuses](/campuses) &middot; [Student Life](/student-life) &middot; [Contact](/contact)

For hostel or transport specifics, call the university switchboard listed on the contact page.`,
      suggestions: [
        "Where are the campuses located?",
        "Explore student life",
        "Contact the university",
      ],
    },
  },
  {
    id: "library",
    phrases: ["central library", "digital library", "library resources"],
    keywords: ["library", "book", "books", "journal", "journals", "research", "oric", "database", "hec digital"],
    answer: {
      reply: `### Central Library & Research

- **Central Library** (Main Campus, Charbagh): print and digital collections for teaching and research.
- **Digital access**: HEC National Digital Library and online journals.
- **Research support**: the Office of Research, Innovation & Commercialization (ORIC) supports research projects, collaborations and publications.

[Central Library](/library) &middot; [Research & ORIC](/research) &middot; [PhD Programs](/programs)`,
      suggestions: [
        "How can I access digital journals?",
        "Tell me about PhD programs",
        "Contact the university",
      ],
    },
  },

  /* ------------------------------- Examinations ---------------------------- */
  {
    id: "examinations",
    phrases: ["exam result", "date sheet", "get transcript", "controller of examinations"],
    keywords: ["exam", "exams", "examination", "examinations", "result", "results", "transcript", "dmc", "degree", "marksheet", "reevaluation", "rechecking"],
    answer: {
      reply: `### Examinations, Results & Transcripts

The Controller of Examinations office handles date sheets, results, transcripts and degree issuance.

- **Examinations services**: [/examinations](/examinations)
- **Controller of Examinations**: [/administration/controller-of-examination](/administration/controller-of-examination)
- **Forms & downloads**: [/downloads](/downloads)
- **Contact**: +92-946-920831

For transcripts, corrections or re-checking, bring your CNIC/B-Form, DMC and the required form. Result notifications are posted through official university channels.`,
      suggestions: [
        "Where can I see exam results?",
        "How do I get my transcript?",
        "Contact the examinations office",
      ],
    },
  },

  /* ------------------------------ Student life ----------------------------- */
  {
    id: "student-life",
    phrases: ["student life", "student societies", "clubs and societies"],
    keywords: ["society", "societies", "club", "clubs", "sports", "event", "events", "activity", "activities", "life", "alumni", "convocation"],
    answer: {
      reply: `### Student Life

Life at the university goes beyond the classroom: societies, sports, seminars, cultural events and convocations.

- [Student Life](/student-life)
- [Events](/events)
- [Event Gallery](/event-gallery)
- [Gallery](/gallery)
- [Alumni](/alumni)

For a specific society or activity, contact the office listed on the student life page.`,
      suggestions: [
        "What events are happening?",
        "Where are the campuses located?",
        "Contact the university",
      ],
    },
  },
  {
    id: "events",
    phrases: ["academic calendar", "upcoming events"],
    keywords: ["calendar", "event", "function", "seminar", "workshop", "conference"],
    answer: {
      reply: `### Events & Academic Calendar

The university publishes upcoming events, seminars, conferences and academic calendar dates on its events pages.

- [Events](/events)
- [Event Gallery](/event-gallery)

For exam-related dates, also check [Examinations](/examinations) and [Announcements](/announcements).`,
      suggestions: [
        "Where can I see exam results?",
        "Explore student life",
        "View announcements",
      ],
    },
  },

  /* ---------------------------------- Contact ------------------------------ */
  {
    id: "contact",
    phrases: ["phone number", "email address", "how can i contact", "contact office"],
    keywords: ["contact", "phone", "telephone", "email", "call", "helpline", "inquiry", "number", "office", "admissions office"],
    answer: {
      reply: `### Contact the University

- **Address**: University of Swat, Main Campus, Charbagh, District Swat, KP, Pakistan
- **VC Office**: +92-946-730510
- **Admissions Office**: +92-946-920809
- **Registrar Office**: +92-946-920814
- **Controller of Examinations**: +92-946-920831
- **Women Campus**: +92-946-920867 / 920868

[Contact & Directory](/contact) &middot; [Administration](/administration)`,
      suggestions: [
        "Where is the Main Campus?",
        "How do I apply for admissions?",
        "View all academic departments",
      ],
    },
  },

  /* ------------------------------ Administration --------------------------- */
  {
    id: "leadership",
    phrases: ["vice chancellor", "who is the vc", "registrar office"],
    keywords: ["vc", "chancellor", "husnul", "amin", "registrar", "administration", "admin", "governance", "senate", "syndicate"],
    answer: {
      reply: `### Leadership & Administration

- **Vice Chancellor**: Prof. Dr. Husnul Amin
- Governance follows the Khyber Pakhtunkhwa Universities Act with the Senate, Syndicate and Academic Council.

Offices: VC Secretariat, Registrar, Controller of Examinations, Directorate of Admissions, Finance & Treasurer, and others.

- [Vice Chancellor's Message](/vice-chancellor)
- [Administration Directory](/administration)
- [Leadership](/leadership)`,
      suggestions: [
        "Read the Vice Chancellor's message",
        "Contact the Registrar Office",
        "Learn about university history",
      ],
    },
  },
  {
    id: "history",
    phrases: ["when was the university established", "about the university", "university history"],
    keywords: ["history", "established", "founded", "2010", "about", "hec", "recognized", "accredited", "ranking"],
    answer: {
      reply: `### About the University of Swat

- Established in **2010** as a public-sector university in Swat Valley, Khyber Pakhtunkhwa.
- Motto: *"Aspiring for Quality Education with Relevance"*.
- Operates the Main Campus (Charbagh) and the Women Campus.
- Offers undergraduate, MS/MPhil and PhD programs across 6 faculties.
- Recognized by the Higher Education Commission (HEC) of Pakistan.

- [History](/history)
- [About Us](/about)
- [Campuses](/campuses)`,
      suggestions: [
        "Tell me about the Vice Chancellor",
        "Where are the campuses located?",
        "Browse programs",
      ],
    },
  },

  /* --------------------------------- Apply --------------------------------- */
  {
    id: "apply-online",
    phrases: ["apply now", "online portal", "application status", "how to check my application"],
    keywords: ["portal", "login", "signup", "register", "account", "status", "track", "form"],
    answer: {
      reply: `### Online Application Portal

You can start or continue your application online:

- [Apply Online](/apply)
- [Admissions](/admissions)
- [How to Apply](/admissions/guide/how-to-apply)

**Tips**

1. Keep scans of your documents ready (certificates, CNIC/B-Form, photo).
2. Choose the correct campus and program.
3. Save your application number to track test, merit and interview updates.
4. Pay the processing fee only through the generated challan.

If you cannot log in or your documents are rejected, contact the Admissions Office on **+92-946-920809**.`,
      suggestions: [
        "What documents are required?",
        "What are the admission eligibility requirements?",
        "When do admissions open?",
      ],
    },
  },

  /* --------------------------- News / jobs / tenders ----------------------- */
  {
    id: "news",
    phrases: ["latest news", "job openings", "university jobs", "tender notice"],
    keywords: ["news", "announcement", "announcements", "notice", "notices", "job", "jobs", "vacancy", "vacancies", "tender", "tenders", "career", "careers", "employment"],
    answer: {
      reply: `### News, Announcements & Opportunities

Official updates from the University of Swat:

- [Announcements](/announcements) – admission notices, jobs, tenders
- [Newsroom](/news) – university news
- [Jobs / Careers](/careers)
- [Tenders](/tenders)
- [Downloads](/downloads)

Always verify details in the official notice before applying or submitting a tender.`,
      suggestions: [
        "How do I apply for admissions?",
        "View events",
        "Contact the university",
      ],
    },
  },

  /* -------------------------------- Other ---------------------------------- */
  {
    id: "alumni",
    phrases: ["alumni association", "graduated students"],
    keywords: ["alumni", "graduate", "graduates", "convocation", "degree holders"],
    answer: {
      reply: `### Alumni

Graduates of the University of Swat are part of a growing alumni community.

- [Alumni](/alumni)
- [Events](/events) – convocations and reunions
- [Contact](/contact) for alumni-related queries`,
      suggestions: [
        "Explore student life",
        "What events are happening?",
        "Contact the university",
      ],
    },
  },
  {
    id: "complaints",
    phrases: ["report an issue", "file a complaint", "register a complaint"],
    keywords: ["complaint", "complaints", "issue", "problem", "harassment", "grievance", "wrong"],
    answer: {
      reply: `### Complaints & Grievances

The university provides channels for academic, administrative and service complaints.

- [Complaints](/complaints)
- [Report an Issue](/report-issue)
- Serious matters (including harassment) are handled through the university's statutory committees.

For urgent help, contact the relevant office directly via the [Contact Directory](/contact).`,
      suggestions: [
        "Contact the university",
        "Where is the Main Campus?",
        "How do I apply for admissions?",
      ],
    },
  },
  {
    id: "international",
    phrases: ["international students", "students from other countries"],
    keywords: ["international", "foreign", "visa", "abroad", "exchange"],
    answer: {
      reply: `### International & Exchange Students

International applicants should:

1. Check the program's eligibility on its program page.
2. Apply through the admissions portal.
3. Keep valid passport, visa and equivalence documents ready.

Contact the university before applying to confirm equivalence of your certificates and current intake availability.

- [Programs](/programs) &middot; [Admissions](/admissions) &middot; [Contact](/contact)`,
      suggestions: [
        "What programs are offered?",
        "How do I apply for admissions?",
        "Where is the Main Campus?",
      ],
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Public API                                                                */
/* -------------------------------------------------------------------------- */

const GREETING_PATTERN =
  /^(hi|hello|hey|salam|assalam|aoa|greeting|greetings|marhaba|good morning|good afternoon|good evening)\b/;

const THANKS_PATTERN = /^(thanks|thank you|shukriya|jazak|jazakallah)\b/;
const BYE_PATTERN = /^(bye|goodbye|khuda hafiz|see you)\b/;

/**
 * Instant local answer engine. Pure function – safe to run in the browser,
 * on the server, or in tests.
 */
/**
 * Returns how confidently the local knowledge base can answer a query
 * (0 = no match). Useful to decide whether to use AI instead.
 */
export function localMatchScore(query: string): number {
  const normalized = normalize(query);
  const tokens = tokenize(normalized);
  if (!normalized) return 0;
  let best = 0;
  for (const topic of TOPICS) {
    const score = scoreTopic(topic, normalized, tokens);
    if (score > best) best = score;
  }
  return best;
}

export function getLocalAnswer(query: string): LocalAnswer {
  const normalized = normalize(query);
  const tokens = tokenize(normalized);

  if (!normalized) {
    return { ...GREETING, topic: "greeting" };
  }

  let best: { topic: Topic; score: number } | null = null;
  for (const topic of TOPICS) {
    const score = scoreTopic(topic, normalized, tokens);
    if (!best || score > best.score) best = { topic, score };
  }

  const isGreeting = GREETING_PATTERN.test(normalized);

  // A greeting wins unless the message clearly contains a specific topic.
  if (isGreeting && (!best || best.score < 4)) {
    return { ...GREETING, topic: "greeting" };
  }

  if (THANKS_PATTERN.test(normalized) && (!best || best.score < 4)) {
    return { ...THANKS, topic: "thanks" };
  }

  if (BYE_PATTERN.test(normalized) && (!best || best.score < 4)) {
    return { ...GOODBYE, topic: "goodbye" };
  }

  if (best && best.score >= 2) {
    return { ...best.topic.answer, topic: best.topic.id };
  }

  if (isGreeting) {
    return { ...GREETING, topic: "greeting" };
  }

  return { ...FALLBACK, topic: "fallback" };
}

/**
 * Chat entry point used by the API route. It is fully local for now – no
 * external AI provider is called. When a provider is added later, keep the
 * local engine as the fast fallback.
 */
export async function generateChatResponse(messages: ChatMessage[]): Promise<ChatResponse> {
  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");
  const answer = getLocalAnswer(lastUserMessage?.content ?? "");

  return {
    reply: answer.reply,
    suggestions: answer.suggestions,
    source: "knowledge-base",
  };
}
