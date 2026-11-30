export interface QuickLink {
  label: string;
  href: string;
  category: string;
  description: string;
  external?: boolean;
}

const OFFICIAL = "https://uswat.edu.pk";

/**
 * A–Z directory of university pages and services.
 * Internal routes point to this portal; external links point to the official
 * University of Swat site or its verified online services.
 */
export const QUICK_LINKS: QuickLink[] = [
  { label: "About University", href: "/about", category: "About", description: "History, mission and overview of the University of Swat." },
  { label: "Academic Calendar", href: `${OFFICIAL}/academic-calendar/`, category: "Academics", description: "Semester dates and key academic timelines.", external: true },
  { label: "Administration", href: "/administration", category: "Administration", description: "Offices, directorates and university leadership." },
  { label: "Admission Process", href: "/admission-process", category: "Admissions", description: "Step-by-step guide to applying for admission." },
  { label: "Admissions", href: "/admissions", category: "Admissions", description: "Choose BS, MS/MPhil or PhD pathways." },
  { label: "Affiliated Colleges", href: `${OFFICIAL}/public-sector-affiliated-colleges/`, category: "Academics", description: "Public and private sector affiliated colleges.", external: true },
  { label: "Alumni", href: "/alumni", category: "Community", description: "Stories and activities of UOS graduates." },
  { label: "Announcements", href: "/announcements", category: "News", description: "Official notices and updates." },
  { label: "Apply Now", href: "/apply", category: "Admissions", description: "Complete the online admission application." },
  { label: "Archaeology Department", href: "/department/archaeology", category: "Academics", description: "Department of Archaeology at Main Campus." },
  { label: "BS Programs", href: "/programs?level=undergraduate", category: "Academics", description: "Undergraduate degree programs." },
  { label: "Campus Map", href: "/campus-map", category: "Services", description: "Interactive map of departments, offices and campus facilities." },
  { label: "Campuses", href: "/campuses", category: "About", description: "Main Campus, Charbagh and Women Campus." },
  { label: "Careers", href: "/careers", category: "Community", description: "Current job opportunities at the university." },
  { label: "Central Library", href: "/library", category: "Services", description: "Learning resources, journals and digital access." },
  { label: "CMS", href: "http://cms1.uswat.edu.pk/", category: "Online Services", description: "Campus Management System for enrolled students.", external: true },
  { label: "Complaints", href: "/complaints", category: "Services", description: "Submit and track a university complaint." },
  { label: "Contact / Directory", href: "/contact", category: "About", description: "Office and department contact details." },
  { label: "Contact List", href: `${OFFICIAL}/contact-list/`, category: "About", description: "Official telephone directory of offices and departments.", external: true },
  { label: "Current Students", href: "/current-students", category: "Students", description: "Exams, CMS, scholarships and student services." },
  { label: "Decision Desk", href: "/decision-desk", category: "Admissions", description: "Program, eligibility and fee on one screen." },
  { label: "Departments", href: "/departments", category: "Academics", description: "Browse all teaching departments and faculties." },
  { label: "Digital Library", href: "http://www.digitallibrary.edu.pk/uniofswat.html", category: "Online Services", description: "HEC digital library resources for UoS.", external: true },
  { label: "Digital Transformation of Payment", href: `${OFFICIAL}/2025/07/digit/`, category: "Online Services", description: "Online payment services for students.", external: true },
  { label: "Directorate of Admissions", href: `${OFFICIAL}/directorate-of-admissions/`, category: "Admissions", description: "Official admissions directorate website.", external: true },
  { label: "Directorate of IT", href: `${OFFICIAL}/directorate-of-it/`, category: "Administration", description: "Information technology services and support.", external: true },
  { label: "Downloads", href: "/downloads", category: "Services", description: "Forms, documents and downloadable resources." },
  { label: "e-Office", href: `${OFFICIAL}/e-office/`, category: "Online Services", description: "Official e-Office portal.", external: true },
  { label: "Eligibility", href: "/eligibility", category: "Admissions", description: "Entry requirements by study level." },
  { label: "Events", href: "/events", category: "News", description: "Upcoming and past university events." },
  { label: "Event Gallery", href: "/event-gallery", category: "Community", description: "Photographs from university events." },
  { label: "Examinations", href: "/examinations", category: "Students", description: "Date sheets, results and exam office information." },
  { label: "Faculties", href: "/faculties", category: "Academics", description: "The six academic faculties of the university." },
  { label: "Faculty Login", href: "http://cms1.uswat.edu.pk/", category: "Online Services", description: "Faculty self-service portal.", external: true },
  { label: "Fee Structure", href: "/fee-structure", category: "Admissions", description: "Fee information for undergraduate and postgraduate study." },
  { label: "Field Excursion", href: `${OFFICIAL}/2026/11/field-excursion-department-of-geology/`, category: "News", description: "Geology department field excursion update.", external: true },
  { label: "Gallery", href: "/gallery", category: "Community", description: "Campus and student life photographs." },
  { label: "History", href: "/history", category: "About", description: "The story of the University of Swat from 2010." },
  { label: "Hunerkada", href: `${OFFICIAL}/hunerkada-center-for-excellence/`, category: "Academics", description: "Centre of Excellence for Art & Culture.", external: true },
  { label: "International Admissions", href: "/admissions/information/international-admissions", category: "Admissions", description: "Guidance for international applicants." },
  { label: "Jobs", href: `${OFFICIAL}/category/jobs/`, category: "Community", description: "Current vacancies and job advertisements.", external: true },
  { label: "Laboratories", href: "/laboratories", category: "Academics", description: "Teaching and research laboratories." },
  { label: "Leadership", href: "/leadership", category: "About", description: "Vice Chancellor and university leadership." },
  { label: "Library", href: `${OFFICIAL}/central-library-office/`, category: "Services", description: "Official central library website.", external: true },
  { label: "Main Campus", href: "/campuses/main", category: "About", description: "Main Campus at Charbagh, Swat." },
  { label: "Media Cell", href: `${OFFICIAL}/press-release/`, category: "News", description: "Official press releases and media updates.", external: true },
  { label: "M-Varsities", href: `${OFFICIAL}/malakand-division-universities/`, category: "About", description: "Universities of the Malakand division.", external: true },
  { label: "News", href: "/news", category: "News", description: "Latest news from the University of Swat." },
  { label: "Newsroom", href: `${OFFICIAL}/newsroom/`, category: "News", description: "Official university newsroom.", external: true },
  { label: "NCHD Literacy Initiative", href: "/news/university-of-swat-joins-hands-with-nchd-for-each-one-teach-one", category: "News", description: "'Each One Teach One' partnership announcement." },
  { label: "Office 365", href: `${OFFICIAL}/office-365/`, category: "Online Services", description: "Microsoft 365 access for university users.", external: true },
  { label: "ORIC", href: "/research", category: "Research", description: "Research, innovation and commercialisation." },
  { label: "PQR", href: `${OFFICIAL}/pqr/`, category: "Online Services", description: "Pakistan Qualification Register verification.", external: true },
  { label: "Partners & MoUs", href: "/partners", category: "Services", description: "Verified academic, industry and community partners of the university." },
  { label: "Professional Development", href: "/professional-development", category: "Students", description: "Workshops, short courses and skills pathways." },
  { label: "Programs", href: "/programs", category: "Academics", description: "All undergraduate and postgraduate programs." },
  { label: "QEC", href: `${OFFICIAL}/quality-enhancement-cell/`, category: "Administration", description: "Quality Enhancement Cell.", external: true },
  { label: "Quick Links", href: "/quick-links", category: "Services", description: "This A–Z directory of pages and services." },
  { label: "Report an Issue", href: "/report-issue", category: "Services", description: "Report a problem with this website." },
  { label: "Research", href: "/research", category: "Research", description: "Research institutes, projects and journals." },
  { label: "Rules / Policies", href: `${OFFICIAL}/rules/`, category: "Administration", description: "University rules and policies.", external: true },
  { label: "Scholarships", href: "/admissions/information/scholarships", category: "Admissions", description: "Financial aid and scholarship schemes." },
  { label: "Search", href: "/search", category: "Services", description: "Search the university website." },
  { label: "Seminar on Anti Drug Awareness", href: "/news/seminar-on-anti-drug-awareness", category: "News", description: "Awareness session for students." },
  { label: "Student Life", href: "/student-life", category: "Students", description: "Campus life, clubs and societies." },
  { label: "Students Loan Schemes", href: `${OFFICIAL}/2026/10/students-loan-shemes/`, category: "Services", description: "Student loan scheme announcement.", external: true },
  { label: "Tenders", href: "/tenders", category: "Administration", description: "Current procurement notices and tenders." },
  { label: "Treasurer Office", href: `${OFFICIAL}/treasurer-office/`, category: "Administration", description: "Finance and treasury office.", external: true },
  { label: "Vice Chancellor's Message", href: "/vice-chancellor", category: "About", description: "Message from Prof. Dr. Husnul Amin." },
  { label: "Whisper Map", href: "/whisper-map", category: "Students", description: "Answers to the questions every new student asks." },
  { label: "Women Campus", href: "/campuses/women", category: "About", description: "University of Swat Women Campus." },
];
