export interface CstProgramDetail {
  name: string;
  level: string;
  meta: string;
  summary: string;
  highlights: string[];
}

export interface CstEvent {
  category: string;
  title: string;
  date: string;
  venue: string;
  description: string;
}

export interface CstNotice {
  month: string;
  title: string;
  description: string;
}

export interface CstGalleryItem {
  image: string;
  caption: string;
}

export interface CstAlumniStory {
  name: string;
  role: string;
  company: string;
  quote: string;
  image?: string;
}

export const CST_TABS = [
  { id: "overview", label: "Overview" },
  { id: "programs", label: "Programs" },
  { id: "faculty", label: "Faculty" },
  { id: "labs", label: "Labs" },
  { id: "events", label: "Events" },
  { id: "news", label: "News" },
  { id: "careers", label: "Careers" },
  { id: "alumni", label: "Alumni" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
] as const;

export const CST_HERO_DESCRIPTION =
  "The Department of Computer and Software Technology (Faculty of Physical, Numerical and Computational Sciences) is based at Main Campus, Charbagh, Swat. It aims to provide education and training at all levels and contribute to the national pool of computer scientists who can meet the demands of industry and academia. Undergraduate pathways cover Computer Science, Software Engineering, Information Technology, Artificial Intelligence and Data Science, with graduate study through MS and PhD Computer Science. AI themes include computing and mathematics, machine learning, NLP, vision, knowledge representation and ethics; Data Science combines statistics, algorithms, data management and machine learning for application areas such as agriculture, healthcare, governance, finance and education.";

export const CST_ACCREDITATIONS = [
  "NCEAC — BS Computer Science",
  "NCEAC — BS Information Technology",
  "NCEAC — BS Software Engineering",
];

export const CST_MESSAGE =
  "Welcome to the Department of Computer and Software Technology at Main Campus, Charbagh. We prepare skilled graduates for industry and academia through accredited BS, MS and PhD pathways, a growing research culture in networks, AI, data science, software engineering and cybersecurity, and strong faculty mentoring. I invite prospective students to explore our programs and join a community committed to quality computing education with relevance.";

export const CST_PROGRAMS: CstProgramDetail[] = [
  {
    name: "BS Computer Science",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "Produces high-quality computer scientists with a broad vision, strong social values, and balanced exposure to humanities, ethics and communication alongside core computing.",
    highlights: [
      "Core computing + supporting mathematics",
      "Final-year project culture",
      "NCEAC-accredited pathway",
    ],
  },
  {
    name: "BS Software Engineering",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "Focuses on software process, design, quality and industry-ready engineering practice for building reliable systems.",
    highlights: [
      "Software lifecycle focus",
      "Team project work",
      "NCEAC-accredited pathway",
    ],
  },
  {
    name: "BS Information Technology",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "Builds applied IT professionals for systems, networks, databases and enterprise technology roles.",
    highlights: [
      "Applied IT skills",
      "Systems & networks",
      "NCEAC-accredited pathway",
    ],
  },
  {
    name: "BS Artificial Intelligence",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "Gives in-depth knowledge to transform complex scenarios into actionable decisions using knowledge, vision, language and large datasets to enhance human capabilities.",
    highlights: [
      "Machine learning & neural networks",
      "NLP, vision and symbolic computation",
      "Ethics and social-responsibility coursework",
      "Long-term projects in agriculture, health, governance and education",
    ],
  },
  {
    name: "BS Data Science",
    level: "Undergraduate",
    meta: "4 years · 8 semesters",
    summary:
      "Dual emphasis on statistics and computer science with foundational training in statistical and mathematical aspects of data analysis.",
    highlights: [
      "Algorithms & data structures",
      "Data management & machine learning",
      "Career preparation for data analysis roles",
    ],
  },
  {
    name: "MS Computer Science",
    level: "Graduate",
    meta: "2 years",
    summary:
      "Advanced study and research training coordinated through the department MS office for specialization in computing research themes.",
    highlights: [
      "Research methods",
      "Specialization tracks",
      "Thesis / project options",
    ],
  },
  {
    name: "PhD in Computer Science",
    level: "Doctoral",
    meta: "As per HEC / university rules",
    summary:
      "Doctoral research pathway supported by HEC-approved supervisors in areas such as data science, networks and computing systems.",
    highlights: [
      "Supervised research",
      "Publication expectations",
      "National research linkages",
    ],
  },
];

export const CST_EVENTS: CstEvent[] = [
  {
    category: "Competition",
    title: "Hackathon: Code for the Valley",
    date: "20 Nov 2026 · 9:00 AM",
    venue: "CS Lab Complex",
    description:
      "Student teams prototype AI/IT solutions for education, civic services and local enterprise needs in Swat.",
  },
  {
    category: "Seminar",
    title: "Seminar: Wireless Networks & Emerging Systems",
    date: "28 Nov 2026 · 11:00 AM",
    venue: "Seminar Hall A",
    description:
      "Faculty-led session connecting wireless networking research with practical campus and regional use-cases.",
  },
  {
    category: "Colloquium",
    title: "MS Research Colloquium",
    date: "05 Dec 2026 · 2:00 PM",
    venue: "Department Seminar Room",
    description:
      "Graduate scholars present work-in-progress in data science, software engineering and networks.",
  },
  {
    category: "Talk",
    title: "Alumni Tech Talk: From DC&ST to Industry",
    date: "12 Dec 2026 · 3:00 PM",
    venue: "Online + Campus",
    description:
      "Graduates share career paths in software, data and public-sector IT roles.",
  },
];

export const CST_NOTICES: CstNotice[] = [
  {
    month: "Nov 2026",
    title: "BS Artificial Intelligence pathway highlighted for incoming applicants",
    description:
      "Department continues promoting the AI program curriculum covering ML, NLP, vision and socially responsible AI applications.",
  },
  {
    month: "Oct 2026",
    title: "NCEAC accreditation milestone for CS, IT and SE programs",
    description:
      "Department celebrates national accreditation recognition for core undergraduate computing programs.",
  },
  {
    month: "Sep 2026",
    title: "Board of Studies materials updated for program schemes",
    description:
      "Students and faculty can review updated curriculum references for CS, IT and Software Engineering.",
  },
];

export const CST_GALLERY: CstGalleryItem[] = [
  {
    image: "/uos/department-cst/lab-programming.avif",
    caption: "Programming & software engineering lab",
  },
  {
    image: "/uos/department-cst/lab-network.avif",
    caption: "Networking and systems lab",
  },
  {
    image: "/uos/department-cst/lab-project.avif",
    caption: "Student computing project studio",
  },
  {
    image: "/uos/department-cst/building-academic-block.avif",
    caption: "Academic Block A — Computing department building",
  },
  {
    image: "/uos/department-cst/hero-campus.jpg",
    caption: "Main Campus academic buildings, Charbagh",
  },
  {
    image: "/uos/department-cst/faculty-group.jpg",
    caption: "Computing faculty academic engagement",
  },
];

export const CST_ALUMNI: CstAlumniStory[] = [
  {
    name: "Syed Syab Ahmad Shah",
    role: "Founder, MenteE · BS Software Engineering, 2020–24",
    company: "MenteE",
    quote:
      "At MenteE we build AI for Humanity — open research, reproducible methods and useful systems, published as we go.",
    image: "/alumni/syab-linkedin.jpg",
  },
  {
    name: "Mahboob Iqbal",
    role: "Full MERN Stack Developer · BS Software Engineering, 2020–24",
    company: "Visiting Lecturer, University of Swat",
    quote:
      "Visiting lecturer at the University of Swat and a full MERN stack developer, mentoring students in modern web engineering.",
    image: "/alumni/mahboob.jpg",
  },
  {
    name: "Khalil Ur Rahman",
    role: "Full-Stack Developer · BS Software Engineering, 2021–25",
    company: "Visiting Lecturer, University of Swat",
    quote:
      "Visiting lecturer at the University of Swat and a full-stack developer contributing to teaching and student projects.",
    image: "/alumni/khalil.jpg",
  },
];

export const CST_LINKAGES = [
  "National research and accreditation linkages through HEC / NCEAC frameworks",
  "International academic exposure via faculty postdocs and overseas graduate training (Korea, Portugal, Thailand, Malaysia)",
  "Regional industry and public-sector placement pathways for computing graduates (demo listings)",
];

export const CST_CONTACT = {
  phone: "+92-946-613082",
  hours: "Mon–Fri, 9:00 AM – 3:00 PM",
  officialUrl:
    "https://uswat.edu.pk/department-of-computer-and-software-technology/",
};
