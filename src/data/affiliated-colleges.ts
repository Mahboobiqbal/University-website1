export type CollegeSector = "public" | "private";

export interface AffiliatedCollege {
  id: string;
  name: string;
  district: "Swat" | "Shangla" | "Buner";
  sector: CollegeSector;
  /** Degree programmes the college is affiliated for. */
  programmes: string[];
  /** First year of affiliation, shown as the college's affiliation record. */
  since: number;
  /** Short location hint (town / bypass) where the official list provides one. */
  location?: string;
}

/**
 * Public sector affiliated colleges.
 * Source: University of Swat, "Public Sector Affiliated Colleges".
 */
export const PUBLIC_COLLEGES: AffiliatedCollege[] = [
  {
    id: "govt-girls-degree-college-barikot",
    name: "Govt. Girls Degree College Barikot",
    district: "Swat",
    sector: "public",
    programmes: ["BS English", "BS Botany", "BS Urdu"],
    since: 2021,
  },
  {
    id: "govt-girls-degree-college-kanju",
    name: "Govt. Girls Degree College Kanju",
    district: "Swat",
    sector: "public",
    programmes: ["BS Botany", "BS Urdu"],
    since: 2018,
  },
  {
    id: "govt-degree-college-khwaza-khela",
    name: "Govt. Degree College Khwaza Khela",
    district: "Swat",
    sector: "public",
    programmes: ["BS English"],
    since: 2018,
  },
  {
    id: "govt-girls-degree-college-khwaza-khela",
    name: "Govt. Girls Degree College Khwaza Khela",
    district: "Swat",
    sector: "public",
    programmes: ["BS Chemistry", "BS Political Science"],
    since: 2024,
  },
  {
    id: "govt-degree-college-mingora",
    name: "Govt. Degree College Mingora",
    district: "Swat",
    sector: "public",
    programmes: ["BS Physics", "BS Chemistry", "BS Economics"],
    since: 2018,
  },
  {
    id: "govt-degree-college-madyan",
    name: "Govt. Degree College Madyan",
    district: "Swat",
    sector: "public",
    programmes: ["BS Chemistry", "BS Geography", "BS English", "BS Computer Science"],
    since: 2018,
  },
  {
    id: "govt-girls-degree-college-madyan",
    name: "Govt. Girls Degree College Madyan",
    district: "Swat",
    sector: "public",
    programmes: ["BS Zoology", "BS English"],
    since: 2024,
  },
  {
    id: "dr-khan-shaheed-govt-degree-college-kabal",
    name: "Dr. Khan Shaheed Govt. Degree College, Kabal",
    district: "Swat",
    sector: "public",
    programmes: [
      "BS Zoology",
      "BS Urdu",
      "BS Mathematics",
      "BS Computer Science",
      "BS Botany",
      "BS Physics",
      "BS Islamic Studies",
      "BS Pakistan Studies",
    ],
    since: 2018,
  },
  {
    id: "govt-afzal-khan-lala-pg-college-matta",
    name: "Govt. Afzal Khan Lala Postgraduate College, Matta",
    district: "Swat",
    sector: "public",
    programmes: [
      "BS Physics",
      "BS Chemistry",
      "BS Botany",
      "BS Mathematics",
      "BS Economics",
      "BS English",
      "BS Islamic Studies",
      "BS Pakistan Studies",
      "BS Computer Science",
      "BS Zoology",
    ],
    since: 2014,
  },
  {
    id: "govt-girls-degree-college-matta",
    name: "Govt. Girls Degree College Matta",
    district: "Swat",
    sector: "public",
    programmes: ["BS Chemistry"],
    since: 2024,
  },
  {
    id: "govt-college-of-management-sciences-sangota",
    name: "Govt. College of Management Sciences, Sangota",
    district: "Swat",
    sector: "public",
    programmes: ["BS Commerce", "BBA (Semester System)", "BS Computer Science"],
    since: 2018,
  },
  {
    id: "govt-pg-jahanzeb-college-saidu-sharif",
    name: "Govt. Postgraduate Jahanzeb College, Saidu Sharif",
    district: "Swat",
    sector: "public",
    programmes: [
      "BS English",
      "BS Urdu",
      "BS Physics",
      "BS Computer Science",
      "BS Chemistry",
      "BS Botany",
      "BS Zoology",
      "BS Mathematics",
      "BS Statistics",
      "BS Political Science",
      "BS History",
      "BS Pakistan Studies",
      "BS Economics",
      "BS Islamic Studies",
      "BS Pashto",
      "BS Sociology",
      "BS Health & Physical Education",
      "BS Electronics",
    ],
    since: 2012,
  },
  {
    id: "govt-degree-college-saidu-sharif",
    name: "Govt. Degree College Saidu Sharif, Swat",
    district: "Swat",
    sector: "public",
    programmes: ["BS Computer Science"],
    since: 2024,
  },
  {
    id: "govt-girls-degree-college-no-02-saidu-sharif",
    name: "Govt. Girls Degree College No. 02, Saidu Sharif",
    district: "Swat",
    sector: "public",
    programmes: ["BS Pakistan Studies"],
    since: 2024,
  },
  {
    id: "govt-degree-college-alpurai",
    name: "Govt. Degree College Alpurai",
    district: "Shangla",
    sector: "public",
    programmes: ["BS Chemistry", "BS Physics", "BS Pakistan Studies"],
    since: 2018,
  },
  {
    id: "govt-degree-college-chakesar",
    name: "Govt. Degree College Chakesar",
    district: "Shangla",
    sector: "public",
    programmes: ["BS Computer Science"],
    since: 2024,
  },
  {
    id: "govt-degree-college-puran",
    name: "Govt. Degree College Puran",
    district: "Shangla",
    sector: "public",
    programmes: ["BS Botany", "BS Urdu"],
    since: 2024,
  },
  {
    id: "govt-college-of-commerce-besham",
    name: "Govt. College of Commerce and Management Sciences, Besham",
    district: "Shangla",
    sector: "public",
    programmes: ["BBA (Hons)"],
    since: 2024,
  },
  {
    id: "govt-degree-college-daggar",
    name: "Govt. Degree College Daggar",
    district: "Buner",
    sector: "public",
    programmes: ["BS Pakistan Studies", "BS Pashto", "BS Islamic Studies"],
    since: 2018,
  },
];

/**
 * Private sector affiliated colleges.
 * Source: University of Swat, "Private Sector Affiliated Colleges".
 */
export const PRIVATE_COLLEGES: AffiliatedCollege[] = [
  {
    id: "kabal-education-academy",
    name: "Kabal Education Academy",
    location: "Kabal, Swat",
    district: "Swat",
    sector: "private",
    programmes: ["BS Zoology", "BS English"],
    since: 2018,
  },
  {
    id: "siratul-jannat-model-college-kulader",
    name: "Siratul Jannat Model College Kulader",
    district: "Swat",
    sector: "private",
    programmes: ["BS Islamic Studies"],
    since: 2021,
  },
  {
    id: "imperial-school-and-college-kanju",
    name: "Imperial School and College of Excellence, Kanju Township",
    district: "Swat",
    sector: "private",
    programmes: ["BS English"],
    since: 2023,
  },
  {
    id: "swat-educational-complex-of-modern-studies",
    name: "Swat Educational Complex of Modern Studies, Shadara Watkey",
    district: "Swat",
    sector: "private",
    programmes: [
      "BS Botany",
      "BS Pakistan Studies",
      "BS Zoology",
      "BS Chemistry",
      "BS English",
      "BS Physics",
      "BS Computer Science",
      "BS Education",
      "B.Ed. (1.5)",
    ],
    since: 2023,
  },
  {
    id: "al-madina-model-school-and-college-saidu-sharif",
    name: "Al-Madina Model School and College, Saidu Sharif",
    district: "Swat",
    sector: "private",
    programmes: ["BS English", "BS Zoology"],
    since: 2023,
  },
  {
    id: "sps-college-girls-campus-rahimabad",
    name: "SPS College Girls Campus, Qambar Bypass Rahimabad",
    district: "Swat",
    sector: "private",
    programmes: ["BS Zoology", "BS English", "BS Chemistry"],
    since: 2024,
  },
  {
    id: "new-shangla-public-school-and-college-besham",
    name: "New Shangla Public School and College, Besham",
    district: "Shangla",
    sector: "private",
    programmes: ["BS English", "BS Botany"],
    since: 2024,
  },
  {
    id: "jinnah-college-of-modern-studies-kabal",
    name: "Jinnah College of Modern Studies, Guljaba, Kabal",
    district: "Swat",
    sector: "private",
    programmes: ["BS English", "BS Computer Science"],
    since: 2024,
  },
];

export const AFFILIATED_COLLEGES = [...PUBLIC_COLLEGES, ...PRIVATE_COLLEGES];

export const AFFILIATION_STATS = {
  publicColleges: PUBLIC_COLLEGES.length,
  privateColleges: PRIVATE_COLLEGES.length,
  districts: Array.from(new Set(AFFILIATED_COLLEGES.map((college) => college.district))).length,
  programmes: Array.from(
    new Set(AFFILIATED_COLLEGES.flatMap((college) => college.programmes))
  ).length,
};
