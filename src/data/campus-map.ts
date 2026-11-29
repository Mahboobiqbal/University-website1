export type CampusPinType = "campus" | "department" | "service" | "facility";

export interface CampusPin {
  id: string;
  name: string;
  shortName: string;
  lat: number;
  lng: number;
  type: CampusPinType;
  detail: string;
  href?: string;
  phone?: string;
}

/**
 * Coordinates supplied by the University of Swat project team from Google Maps.
 * Basemap tiles are OpenStreetMap / Esri World Imagery.
 * Map data © OpenStreetMap contributors.
 */
export const CAMPUS_CENTRE: [number, number] = [34.8551, 72.4524];
export const CAMPUS_ZOOM = 17;

export const CAMPUS_PINS: CampusPin[] = [
  {
    id: "main-gate",
    shortName: "Main Gate",
    name: "University of Swat — Main Gate",
    lat: 34.85247689803932,
    lng: 72.4423599345756,
    type: "campus",
    detail: "Main entrance to the Main Campus at Charbagh, Swat.",
    href: "/campuses/main",
  },
  {
    id: "women-campus",
    shortName: "Women Campus",
    name: "Women Campus",
    lat: 34.8561569,
    lng: 72.4499852,
    type: "campus",
    detail: "Women Campus of the University of Swat. Location verified from Google Maps (November 2026).",
    href: "/campuses/women",
    phone: "+92-946-920867 / 920868",
  },
  {
    id: "admin-block",
    shortName: "Admin Block",
    name: "Administrative Block",
    lat: 34.85482045254769,
    lng: 72.45257065330877,
    type: "service",
    detail: "Central administration and principal university offices.",
    href: "/administration",
  },
  {
    id: "directorate",
    shortName: "Directorate",
    name: "Directorate (Main Campus)",
    lat: 34.85467562138475,
    lng: 72.45241674484647,
    type: "service",
    detail: "Directorate offices beside the Administrative Block.",
    href: "/administration",
  },
  {
    id: "examination",
    shortName: "Examinations",
    name: "Controller of Examinations",
    lat: 34.853675360338116,
    lng: 72.45169644278843,
    type: "service",
    detail: "Examination Block — date sheets, results and exam services.",
    href: "/examinations",
    phone: "+92-946-920831",
  },
  {
    id: "library",
    shortName: "Library",
    name: "Central Library",
    lat: 34.85522564182811,
    lng: 72.45561837070434,
    type: "service",
    detail: "Central Library with print and HEC digital resources.",
    href: "/library",
  },
  {
    id: "academic-block",
    shortName: "Academic Block",
    name: "Academic Block",
    lat: 34.85536951110706,
    lng: 72.45265617271802,
    type: "department",
    detail: "Teaching block shared by multiple academic departments.",
    href: "/departments",
  },
  {
    id: "environmental-sciences",
    shortName: "Env. Sciences",
    name: "Department of Environmental Sciences",
    lat: 34.85508917551619,
    lng: 72.45195506762711,
    type: "department",
    detail: "Department of Environmental Sciences.",
    href: "/department/environmental-sciences",
    phone: "+92-946-920872",
  },
  {
    id: "media-communication",
    shortName: "Media & Comm.",
    name: "Department of Media & Communication Studies",
    lat: 34.85551596558167,
    lng: 72.45144042623275,
    type: "department",
    detail: "Department of Media and Communication Studies.",
    href: "/department/media-communication-studies",
  },
  {
    id: "ground",
    shortName: "University Ground",
    name: "University Ground",
    lat: 34.85439973356872,
    lng: 72.45340747010835,
    type: "facility",
    detail: "Sports and event ground on the Main Campus.",
  },
  {
    id: "udiyana-meusum",
    shortName: "Udiyana Meusum",
    name: "Udiyana Meusum",
    lat: 34.85483061571132,
    lng: 72.45438649271614,
    type: "facility",
    detail: "Campus garden / green space.",
  },
  {
    id: "masjid",
    shortName: "Masjid",
    name: "Campus Masjid",
    lat: 34.854676134453584,
    lng: 72.45521606053586,
    type: "facility",
    detail: "Mosque on the Main Campus.",
  },
  {
    id: "bus-stand",
    shortName: "Bus Stand",
    name: "Campus Bus Stand",
    lat: 34.855687825187346,
    lng: 72.45482420992124,
    type: "facility",
    detail: "University transport pickup point.",
  },
  {
    id: "boys-hostel",
    shortName: "Boys Hostel",
    name: "Boys Hostel",
    lat: 34.856458361888656,
    lng: 72.45226087321541,
    type: "facility",
    detail: "On-campus accommodation for male students.",
  },
  {
    id: "tender-location",
    shortName: "Tender Office",
    name: "Tender / Procurement Location",
    lat: 34.85613012846675,
    lng: 72.4564056304201,
    type: "service",
    detail: "Procurement and tender office area.",
    href: "/tenders",
  },
];

export const PIN_TYPE_LABELS: Record<CampusPinType, string> = {
  campus: "Campuses",
  department: "Departments",
  service: "Offices & Services",
  facility: "Campus Facilities",
};
