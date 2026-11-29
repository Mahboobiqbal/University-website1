export type PartnerCategory =
  | "Academic & Research"
  | "Industry & Commerce"
  | "Government & Public"
  | "Community & Health"
  | "Banking & Finance"
  | "Professional & Media";

export interface Partner {
  name: string;
  category: PartnerCategory;
  since: string;
  detail: string;
  source: string;
}

const ORIC_LIST =
  "https://uswat.edu.pk/wp-content/uploads/2025/01/MoU-Signed-Yearwise.pdf";

/** Every entry below is taken from the official UoS ORIC MoU list or an official UoS news page. */
export const PARTNERS: Partner[] = [
  // 2026 partnerships — official news pages
  {
    name: "National Bank of Pakistan",
    category: "Banking & Finance",
    since: "2026",
    detail: "Digital payment solutions (NBP 1-Bill & OTC), student loans and financial services.",
    source: "https://uswat.edu.pk/2026/07/nbp-1-bill-otc-payment-system",
  },
  {
    name: "Helping Hand for Relief and Development (HHRD)",
    category: "Community & Health",
    since: "2026",
    detail: "Humanitarian action, student volunteerism and a campus Youth Empowerment Club.",
    source: "https://uswat.edu.pk/2026/11/university-of-swat-signs-mou-with-helping-hand-for-relief-and-development-hhrd/",
  },
  {
    name: "Nagananda International Institute for Buddhist Studies, Sri Lanka",
    category: "Academic & Research",
    since: "2026",
    detail: "Student/faculty exchange and joint research on Gandhara heritage.",
    source: "https://uswat.edu.pk/2026/11/university-of-swat-and-sri-lankan-niibs-sign-landmark-mou-to-strengthen-research-on-gandhara-civilization/",
  },
  {
    name: "International Islamic University Chittagong, Bangladesh",
    category: "Academic & Research",
    since: "2026",
    detail: "International academic collaboration and research partnership.",
    source: "https://uswat.edu.pk/2026/11/university-of-swat-achieves-major-international-milestone-signs-mou-with-international-islamic-university-chittagong-bangladesh/",
  },
  {
    name: "University of Dhaka, Bangladesh",
    category: "Academic & Research",
    since: "2026",
    detail: "Joint academic programs and exchange of teachers, researchers and students.",
    source: "https://uswat.edu.pk/2026/11/university-of-swat-and-university-of-dhaka-to-sign-mou-for-joint-academic-and-research-collaboration/",
  },
  {
    name: "House of Commons Academy, Islamabad",
    category: "Professional & Media",
    since: "2026",
    detail: "University-based digital civil services preparation programme.",
    source: "https://uswat.edu.pk/2026/11/university-of-swat-has-signed-a-mou-with-house-of-commons-academy-islamabad-to-establish-and-operate-a-dedicated-university-based-digital-civil-services-preparation-program/",
  },
  {
    name: "NOVA CSS Academy, Islamabad",
    category: "Professional & Media",
    since: "2026",
    detail: "CSS/PMS coaching, career counselling and merit-based fee waivers.",
    source: "https://uswat.edu.pk/2026/08/university-of-swat-and-nova-css-academy-islamabad-sign-a-two-year-mou",
  },
  {
    name: "Swat Chamber of Commerce & Industry",
    category: "Industry & Commerce",
    since: "2026",
    detail: "University–industry collaboration, internships and entrepreneurship.",
    source: "https://uswat.edu.pk/2026/10/university-of-swat-and-swat-chamber-of-commerce-and-industry-scci-explore-strategic-collaboration/",
  },
  {
    name: "National Commission for Human Development (NCHD)",
    category: "Community & Health",
    since: "2026",
    detail: "“Each One Teach One” literacy initiative with BS students.",
    source: "https://uswat.edu.pk/2026/11/university-of-swat-joins-hands-with-nchd-for-each-one-teach-one/",
  },

  // Official ORIC MoU list, 2018–2024
  { name: "Lahore University of Management Sciences (LUMS)", category: "Academic & Research", since: "2018", detail: "Academic and research collaboration.", source: ORIC_LIST },
  { name: "Abbottabad University of Science & Technology", category: "Academic & Research", since: "2019", detail: "Academic and research collaboration.", source: ORIC_LIST },
  { name: "Pakistan Agricultural Research Council", category: "Government & Public", since: "2019", detail: "Agricultural research and development.", source: ORIC_LIST },
  { name: "IdeaGist Pakistan", category: "Industry & Commerce", since: "2019", detail: "Innovation and entrepreneurship support.", source: ORIC_LIST },
  { name: "School of Leadership Foundation & UNDP", category: "Community & Health", since: "2020", detail: "Leadership development and community programmes.", source: ORIC_LIST },
  { name: "Pakistan Poverty Alleviation Fund (PPAF)", category: "Banking & Finance", since: "2020", detail: "Poverty alleviation and social protection.", source: ORIC_LIST },
  { name: "Khwaja Fareed University of Engineering & IT", category: "Academic & Research", since: "2020", detail: "Engineering and IT academic partnership.", source: ORIC_LIST },
  { name: "Punjab & KP Information Technology Boards (PITB)", category: "Government & Public", since: "2020", detail: "IT services and digital transformation.", source: ORIC_LIST },
  { name: "Pakistan Alliance for Math & Science (PAMS)", category: "Academic & Research", since: "2021", detail: "Mathematics and science education.", source: ORIC_LIST },
  { name: "Sehat Kahani", category: "Community & Health", since: "2021", detail: "Digital health services and telemedicine.", source: ORIC_LIST },
  { name: "National Vocational & Technical Training Commission", category: "Government & Public", since: "2021", detail: "Vocational and technical training.", source: ORIC_LIST },
  { name: "Social Welfare Department, Swat", category: "Government & Public", since: "2021", detail: "Social welfare and community services.", source: ORIC_LIST },
  { name: "Quaid-e-Azam University, Islamabad", category: "Academic & Research", since: "2021", detail: "Academic and research collaboration.", source: ORIC_LIST },
  { name: "University of Engineering & Technology, Peshawar", category: "Academic & Research", since: "2021", detail: "Engineering education and research.", source: ORIC_LIST },
  { name: "National Business Education Accreditation Council (NBEAC)", category: "Professional & Media", since: "2021", detail: "Business education accreditation and quality.", source: ORIC_LIST },
  { name: "IM | Sciences Peshawar", category: "Academic & Research", since: "2021", detail: "Management and social sciences collaboration.", source: ORIC_LIST },
  { name: "Pakistan Red Crescent Society", category: "Community & Health", since: "2021", detail: "Humanitarian and emergency response.", source: ORIC_LIST },
  { name: "Extreme Commerce", category: "Industry & Commerce", since: "2021", detail: "Digital commerce skills and training.", source: ORIC_LIST },
  { name: "Directorate of Archaeology & Museums, KP", category: "Government & Public", since: "2021", detail: "Heritage research, archaeology and museum studies.", source: ORIC_LIST },
  { name: "The Islamic University of Bahawalpur", category: "Academic & Research", since: "2022", detail: "Academic and research collaboration.", source: ORIC_LIST },
  { name: "College of Home Economics, University of Peshawar", category: "Academic & Research", since: "2023", detail: "Home economics and applied sciences.", source: ORIC_LIST },
  { name: "Pakistan China Institute (PCI)", category: "Academic & Research", since: "2023", detail: "Pakistan–China academic and cultural exchange.", source: ORIC_LIST },
  { name: "Pak Everbright Development Organization", category: "Community & Health", since: "2023", detail: "Community development programmes.", source: ORIC_LIST },
  { name: "Pakistan Institute of Legislative Development and Transparency (PILDAT)", category: "Professional & Media", since: "2023", detail: "Legislative research and governance training.", source: ORIC_LIST },
  { name: "Hunerkada", category: "Community & Health", since: "2023", detail: "Art, culture and creative industries.", source: ORIC_LIST },
  { name: "Khyber Pakhtunkhwa Education Foundation", category: "Government & Public", since: "2024", detail: "Education sector development.", source: ORIC_LIST },
  { name: "LASOONA", category: "Community & Health", since: "2024", detail: "Community development and social services.", source: ORIC_LIST },
  { name: "Saidu Group of Teaching Hospital", category: "Community & Health", since: "2024", detail: "Clinical training and health services.", source: ORIC_LIST },
  { name: "Islamabad Diagnostic Centre (IDC)", category: "Community & Health", since: "2024", detail: "Diagnostic and laboratory services.", source: ORIC_LIST },
  { name: "Study International SI-UK Pakistan", category: "Professional & Media", since: "2024", detail: "International study pathways and admissions guidance.", source: ORIC_LIST },
  { name: "Sarhad Chamber of Commerce & Industry, Peshawar", category: "Industry & Commerce", since: "2024", detail: "Trade, industry and business linkages.", source: ORIC_LIST },
  { name: "Media Matters for Democracy Trust", category: "Professional & Media", since: "2024", detail: "Media freedom and digital rights.", source: ORIC_LIST },
  { name: "Environmental Protection Society", category: "Community & Health", since: "2024", detail: "Environmental protection and sustainability.", source: ORIC_LIST },
  { name: "Sustainable Peace & Development Organization (SPADO)", category: "Community & Health", since: "2024", detail: "Peacebuilding and sustainable development.", source: ORIC_LIST },
  { name: "Shaheed Benazir Bhutto Women University, Peshawar", category: "Academic & Research", since: "2024", detail: "Women's education and research collaboration.", source: ORIC_LIST },
  { name: "National Radio & Telecommunication Corporation", category: "Government & Public", since: "2024", detail: "Telecommunication and broadcast infrastructure.", source: ORIC_LIST },
  { name: "Foundation University Islamabad", category: "Academic & Research", since: "2024", detail: "Academic partnership in health, tourism, media and social sciences.", source: "https://uswat.edu.pk/2024/12/university-of-swat-uos-and-foundation-university-islamabad-fui-have-signed-a-landmark-mou" },
  { name: "Hashoo Foundation", category: "Community & Health", since: "2024", detail: "Community development and tourism skills.", source: ORIC_LIST },
  { name: "Malakand Region Police", category: "Government & Public", since: "2024", detail: "Public safety and community policing.", source: ORIC_LIST },
];

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  "Academic & Research",
  "Industry & Commerce",
  "Government & Public",
  "Community & Health",
  "Banking & Finance",
  "Professional & Media",
];

export const FEATURED_PARTNERS = [
  "National Bank of Pakistan",
  "Swat Chamber of Commerce & Industry",
  "Foundation University Islamabad",
  "Lahore University of Management Sciences (LUMS)",
  "University of Dhaka, Bangladesh",
  "Helping Hand for Relief and Development (HHRD)",
  "Pakistan Agricultural Research Council",
  "Saidu Group of Teaching Hospital",
];
