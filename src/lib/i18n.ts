import type { Language } from "@/components/providers/language-provider";

const MONTHS: Record<string, string> = {
  January: "Ø¬Ù†ÙˆØ±ÛŒ",
  February: "ÙØ±ÙˆØ±ÛŒ",
  March: "Ù…Ø§Ø±Ú†",
  April: "Ø§Ù¾Ø±ÛŒÙ„",
  May: "Ù…Ø¦ÛŒ",
  June: "Ø¬ÙˆÙ†",
  July: "Ø¬ÙˆÙ„Ø§Ø¦ÛŒ",
  August: "Ø§Ú¯Ø³Øª",
  September: "Ø³ØªÙ…Ø¨Ø±",
  October: "Ø§Ú©ØªÙˆØ¨Ø±",
  November: "Ù†ÙˆÙ…Ø¨Ø±",
  December: "Ø¯Ø³Ù…Ø¨Ø±",
  Jan: "Ø¬Ù†ÙˆØ±ÛŒ",
  Feb: "ÙØ±ÙˆØ±ÛŒ",
  Mar: "Ù…Ø§Ø±Ú†",
  Apr: "Ø§Ù¾Ø±ÛŒÙ„",
  Jun: "Ø¬ÙˆÙ†",
  Jul: "Ø¬ÙˆÙ„Ø§Ø¦ÛŒ",
  Aug: "Ø§Ú¯Ø³Øª",
  Sep: "Ø³ØªÙ…Ø¨Ø±",
  Oct: "Ø§Ú©ØªÙˆØ¨Ø±",
  Nov: "Ù†ÙˆÙ…Ø¨Ø±",
  Dec: "Ø¯Ø³Ù…Ø¨Ø±",
};

const MONTH_PATTERN = new RegExp(
  `\\b(${Object.keys(MONTHS).join("|")})\\b`,
  "g"
);

export function tDate(language: Language, value: string): string {
  if (language !== "ur") return value;
  return value.replace(MONTH_PATTERN, (month) => MONTHS[month] ?? month);
}

export const URDU_DICTIONARY: Record<string, string> = {
  // University name and common actions
  "University of Swat": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª",
  "University of Swat Â· Est. 2010": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Â· Ù‚Ø§Ø¦Ù… 2010",
  "UNIVERSITY OF SWAT": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª",
  "University of Swat home": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Ø§ ØµÙØ­Û Ø§ÙˆÙ„",
  "University of Swat Logo": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Ø§ Ù„ÙˆÚ¯Ùˆ",
  Home: "ØµÙØ­Û Ø§ÙˆÙ„",
  "Apply Now": "Ø§Ø¨Ú¾ÛŒ Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø¯ÛŒÚº",
  "Learn More": "Ù…Ø²ÛŒØ¯ Ø¬Ø§Ù†ÛŒÚº",
  "Read More": "Ù…Ø²ÛŒØ¯ Ù¾Ú‘Ú¾ÛŒÚº",
  "Read more": "Ù…Ø²ÛŒØ¯ Ù¾Ú‘Ú¾ÛŒÚº",
  "View More": "Ù…Ø²ÛŒØ¯ Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "View All Programs": "ØªÙ…Ø§Ù… Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  Search: "ØªÙ„Ø§Ø´",
  "Search keywords": "ØªÙ„Ø§Ø´ Ú©Û’ Ø§Ù„ÙØ§Ø¸",
  "Submit search": "ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚº",
  "Open search": "ØªÙ„Ø§Ø´ Ú©Ú¾ÙˆÙ„ÛŒÚº",
  "Close search": "ØªÙ„Ø§Ø´ Ø¨Ù†Ø¯ Ú©Ø±ÛŒÚº",
  "Search suggestions": "ØªÙ„Ø§Ø´ Ú©ÛŒ ØªØ¬Ø§ÙˆÛŒØ²",
  "Search all University of Swat content, or press Enter to view all results.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Ø§ ØªÙ…Ø§Ù… Ù…ÙˆØ§Ø¯ ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚºØŒ ÛŒØ§ ØªÙ…Ø§Ù… Ù†ØªØ§Ø¦Ø¬ Ø¯ÛŒÚ©Ú¾Ù†Û’ Ú©Û’ Ù„ÛŒÛ’ Enter Ø¯Ø¨Ø§Ø¦ÛŒÚºÛ”",
  "What are you looking for?": "Ø¢Ù¾ Ú©ÛŒØ§ ØªÙ„Ø§Ø´ Ú©Ø± Ø±ÛÛ’ ÛÛŒÚºØŸ",
  "Select language": "Ø²Ø¨Ø§Ù† Ù…Ù†ØªØ®Ø¨ Ú©Ø±ÛŒÚº",
  English: "Ø§Ù†Ú¯Ø±ÛŒØ²ÛŒ",
  Urdu: "Ø§Ø±Ø¯Ùˆ",
  Account: "Ø§Ú©Ø§Ø¤Ù†Ù¹",
  "Account menu": "Ø§Ú©Ø§Ø¤Ù†Ù¹ Ù…ÛŒÙ†Ùˆ",
  "Open navigation menu": "Ù†ÛŒÙˆÛŒÚ¯ÛŒØ´Ù† Ù…ÛŒÙ†Ùˆ Ú©Ú¾ÙˆÙ„ÛŒÚº",
  "Close menu": "Ù…ÛŒÙ†Ùˆ Ø¨Ù†Ø¯ Ú©Ø±ÛŒÚº",
  "Toggle high contrast mode": "ÛØ§Ø¦ÛŒ Ú©Ù†Ù¹Ø±Ø§Ø³Ù¹ Ù…ÙˆÚˆ ØªØ¨Ø¯ÛŒÙ„ Ú©Ø±ÛŒÚº",
  "Toggle High Contrast": "ÛØ§Ø¦ÛŒ Ú©Ù†Ù¹Ø±Ø§Ø³Ù¹ ØªØ¨Ø¯ÛŒÙ„ Ú©Ø±ÛŒÚº",
  "Top of Site": "ØµÙØ­Û’ Ú©Ø§ Ø¢ØºØ§Ø²",
  "Follow us": "ÛÙ…ÛŒÚº ÙØ§Ù„Ùˆ Ú©Ø±ÛŒÚº",
  "Your Email Address": "Ø¢Ù¾ Ú©Ø§ Ø§ÛŒ Ù…ÛŒÙ„ Ù¾ØªÛ",
  Subscribe: "Ø±Ú©Ù†ÛŒØª Ø­Ø§ØµÙ„ Ú©Ø±ÛŒÚº",
  "Faculty Login": "ÙÛŒÚ©Ù„Ù¹ÛŒ Ù„Ø§Ú¯ Ø§Ù†",
  "Student Login": "Ø·Ù„Ø¨Û Ù„Ø§Ú¯ Ø§Ù†",
  "Event options": "ØªÙ‚Ø±ÛŒØ¨ Ú©Û’ Ø§Ø®ØªÛŒØ§Ø±Ø§Øª",
  "Previous events": "Ù¾Ú†Ú¾Ù„ÛŒ ØªÙ‚Ø±ÛŒØ¨Ø§Øª",
  "Next events": "Ø§Ú¯Ù„ÛŒ ØªÙ‚Ø±ÛŒØ¨Ø§Øª",
  "Events and Insights": "ØªÙ‚Ø±ÛŒØ¨Ø§Øª Ø§ÙˆØ± Ø¬Ú¾Ù„Ú©ÛŒØ§Úº",
  "Events And Latest News": "ØªÙ‚Ø±ÛŒØ¨Ø§Øª Ø§ÙˆØ± ØªØ§Ø²Û ØªØ±ÛŒÙ† Ø®Ø¨Ø±ÛŒÚº",
  "University of Swat, Main Campus": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§ØªØŒ Ù…Ø±Ú©Ø²ÛŒ Ú©ÛŒÙ…Ù¾Ø³",
  "A major conference bringing scholars and experts together to discuss nature, climate, and human well-being.":
    "Ø§ÛŒÚ© Ø§ÛÙ… Ú©Ø§Ù†ÙØ±Ù†Ø³ Ø¬Ùˆ Ù…Ø§ÛØ±ÛŒÙ† Ú©Ùˆ ÙØ·Ø±ØªØŒ Ø¢Ø¨ Ùˆ ÛÙˆØ§ Ø§ÙˆØ± Ø§Ù†Ø³Ø§Ù†ÛŒ ÙÙ„Ø§Ø­ Ùˆ Ø¨ÛØ¨ÙˆØ¯ Ù¾Ø± Ú¯ÙØªÚ¯Ùˆ Ú©Û’ Ù„ÛŒÛ’ Ø§Ú©Ù¹Ú¾Ø§ Ú©Ø±ØªÛŒ ÛÛ’Û”",
  "An awareness seminar focused on educating students about the risks of drug abuse and promoting a healthy campus.":
    "Ø·Ù„Ø¨Û Ú©Ùˆ Ù…Ù†Ø´ÛŒØ§Øª Ú©Û’ Ù†Ù‚ØµØ§Ù†Ø§Øª Ø³Û’ Ø¢Ú¯Ø§Û Ú©Ø±Ù†Û’ Ø§ÙˆØ± ØµØ­Øª Ù…Ù†Ø¯ Ú©ÛŒÙ…Ù¾Ø³ Ú©Ùˆ ÙØ±ÙˆØº Ø¯ÛŒÙ†Û’ Ú©Û’ Ù„ÛŒÛ’ Ø§ÛŒÚ© Ø¢Ú¯Ø§ÛÛŒ Ø³ÛŒÙ…ÛŒÙ†Ø§Ø±Û”",
  "The university partnered with NCHD to support literacy through a community-focused education initiative.":
    "Ø¬Ø§Ù…Ø¹Û Ù†Û’ Ú©Ù…ÛŒÙˆÙ†Ù¹ÛŒ Ù¾Ø± Ù…Ø¨Ù†ÛŒ ØªØ¹Ù„ÛŒÙ…ÛŒ Ø§Ù‚Ø¯Ø§Ù… Ú©Û’ Ø°Ø±ÛŒØ¹Û’ Ø®ÙˆØ§Ù†Ø¯Ú¯ÛŒ Ú©Ùˆ ÙØ±ÙˆØº Ø¯ÛŒÙ†Û’ Ú©Û’ Ù„ÛŒÛ’ Ø§ÛŒÙ† Ø³ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ú©Û’ Ø³Ø§ØªÚ¾ Ø´Ø±Ø§Ú©Øª Ú©ÛŒÛ”",
  "A memorandum of understanding to strengthen academic collaboration and research on Gandhara civilization.":
    "Ú¯Ù†Ø¯Ú¾Ø§Ø±Ø§ ØªÛØ°ÛŒØ¨ Ù¾Ø± ØªØ¹Ù„ÛŒÙ…ÛŒ ØªØ¹Ø§ÙˆÙ† Ø§ÙˆØ± ØªØ­Ù‚ÛŒÙ‚ Ú©Ùˆ Ù…Ø¶Ø¨ÙˆØ· Ø¨Ù†Ø§Ù†Û’ Ú©Û’ Ù„ÛŒÛ’ Ù…ÙØ§ÛÙ…Øª Ú©ÛŒ ÛŒØ§Ø¯Ø¯Ø§Ø´ØªÛ”",
  "The university launched its solarization project to promote sustainable energy and campus efficiency.":
    "Ø¬Ø§Ù…Ø¹Û Ù†Û’ Ù¾Ø§Ø¦ÛŒØ¯Ø§Ø± ØªÙˆØ§Ù†Ø§Ø¦ÛŒ Ø§ÙˆØ± Ú©ÛŒÙ…Ù¾Ø³ Ú©ÛŒ Ú©Ø§Ø±Ú©Ø±Ø¯Ú¯ÛŒ Ú©Ùˆ ÙØ±ÙˆØº Ø¯ÛŒÙ†Û’ Ú©Û’ Ù„ÛŒÛ’ Ø³ÙˆÙ„Ø±Ø§Ø¦Ø²ÛŒØ´Ù† Ù…Ù†ØµÙˆØ¨Û’ Ú©Ø§ Ø¢ØºØ§Ø² Ú©ÛŒØ§Û”",
  "Go to slide": "Ø³Ù„Ø§Ø¦ÛŒÚˆ Ù¾Ø± Ø¬Ø§Ø¦ÛŒÚº",
  "Featured story": "Ù†Ù…Ø§ÛŒØ§Úº Ø®Ø¨Ø±",
  "University updates": "Ø¬Ø§Ù…Ø¹Û Ú©ÛŒ ØªØ§Ø²Û Ø®Ø¨Ø±ÛŒÚº",
  "View all news": "ØªÙ…Ø§Ù… Ø®Ø¨Ø±ÛŒÚº Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "View All News": "ØªÙ…Ø§Ù… Ø®Ø¨Ø±ÛŒÚº Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "View Academic Calendar": "ØªØ¹Ù„ÛŒÙ…ÛŒ Ú©ÛŒÙ„Ù†ÚˆØ± Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "View All Events": "ØªÙ…Ø§Ù… ØªÙ‚Ø±ÛŒØ¨Ø§Øª Ø¯ÛŒÚ©Ú¾ÛŒÚº",

  // Navigation
  About: "ØªØ¹Ø§Ø±Ù",
  "Life at University": "Ø¬Ø§Ù…Ø¹Û Ù…ÛŒÚº Ø²Ù†Ø¯Ú¯ÛŒ",
  Academics: "ØªØ¹Ù„ÛŒÙ…",
  Research: "ØªØ­Ù‚ÛŒÙ‚",
  Administration: "Ø§Ù†ØªØ¸Ø§Ù…ÛŒÛ",
  "Student Life": "Ø·Ù„Ø¨Û Ú©ÛŒ Ø²Ù†Ø¯Ú¯ÛŒ",
  Newsroom: "Ù†ÛŒÙˆØ² Ø±ÙˆÙ…",
  Announcements: "Ø§Ø¹Ù„Ø§Ù†Ø§Øª",
  Events: "ØªÙ‚Ø±ÛŒØ¨Ø§Øª",
  Careers: "Ù…Ù„Ø§Ø²Ù…ØªÛŒÚº",
  "Contact Us": "Ø±Ø§Ø¨Ø·Û Ú©Ø±ÛŒÚº",
  Programs: "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",
  "Vice Chancellor": "ÙˆØ§Ø¦Ø³ Ú†Ø§Ù†Ø³Ù„Ø±",

  // Hero
  "BUILD YOUR FUTURE": "Ø§Ù¾Ù†Ø§ Ù…Ø³ØªÙ‚Ø¨Ù„ Ø¨Ù†Ø§Ø¦ÛŒÚº",
  "Founded in 2010, the University of Swat serves the Swat Valley and wider region through teaching, research.":
    "2010 Ù…ÛŒÚº Ù‚Ø§Ø¦Ù… ÛÙˆÙ†Û’ ÙˆØ§Ù„ÛŒ Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§ØªØŒ ØªØ¹Ù„ÛŒÙ… Ø§ÙˆØ± ØªØ­Ù‚ÛŒÙ‚ Ú©Û’ Ø°Ø±ÛŒØ¹Û’ ÙˆØ§Ø¯ÛŒ Ø³ÙˆØ§Øª Ø§ÙˆØ± Ú¯Ø±Ø¯ÙˆÙ†ÙˆØ§Ø­ Ú©ÛŒ Ø®Ø¯Ù…Øª Ú©Ø±ØªÛŒ ÛÛ’Û”",
  "Explore Our Story": "ÛÙ…Ø§Ø±ÛŒ Ú©ÛØ§Ù†ÛŒ Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "Explore Programs": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  SCROLL: "Ù†ÛŒÚ†Û’ Ø¬Ø§Ø¦ÛŒÚº",
  "University of Swat student video": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø·Ù„Ø¨Û Ú©ÛŒ ÙˆÛŒÚˆÛŒÙˆ",
  "University of Swat campus and Swat Valley": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Ø§ Ú©ÛŒÙ…Ù¾Ø³ Ø§ÙˆØ± ÙˆØ§Ø¯ÛŒ Ø³ÙˆØ§Øª",

  // About section
  "A public university in Swat": "Ø³ÙˆØ§Øª Ú©ÛŒ Ø§ÛŒÚ© Ø³Ø±Ú©Ø§Ø±ÛŒ Ø¬Ø§Ù…Ø¹Û",
  "About Us": "ÛÙ…Ø§Ø±Û’ Ø¨Ø§Ø±Û’ Ù…ÛŒÚº",
  "Welcome to University of Swat": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù…ÛŒÚº Ø®ÙˆØ´ Ø¢Ù…Ø¯ÛŒØ¯",
  "Years of Quality Education": "Ù…Ø¹ÛŒØ§Ø±ÛŒ ØªØ¹Ù„ÛŒÙ… Ú©Û’ Ø³Ø§Ù„",
  "University of Swat campus": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Ø§ Ú©ÛŒÙ…Ù¾Ø³",
  "University of Swat campus life": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©ÛŒ Ú©ÛŒÙ…Ù¾Ø³ Ù„Ø§Ø¦Ù",
  "Why University of Swat?": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©ÛŒÙˆÚºØŸ",
  "University of Swat empowers you with quality education, practical skills, and a supportive academic community.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ø¢Ù¾ Ú©Ùˆ Ù…Ø¹ÛŒØ§Ø±ÛŒ ØªØ¹Ù„ÛŒÙ…ØŒ Ø¹Ù…Ù„ÛŒ Ù…ÛØ§Ø±ØªÛŒÚº Ø§ÙˆØ± Ù…Ø¹Ø§ÙˆÙ† ØªØ¹Ù„ÛŒÙ…ÛŒ Ù…Ø§Ø­ÙˆÙ„ ÙØ±Ø§ÛÙ… Ú©Ø±ØªØ§ ÛÛ’Û”",
  "Growth and Recognition": "ØªØ±Ù‚ÛŒ Ø§ÙˆØ± Ø§Ø¹ØªØ±Ø§Ù",
  "From its establishment in 2010, the university has grown into a leading public-sector institution serving Swat and beyond.":
    "2010 Ù…ÛŒÚº Ù‚ÛŒØ§Ù… Ú©Û’ Ø¨Ø¹Ø¯ØŒ Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ø§ÙˆØ± Ø§Ø³ Ø³Û’ Ø¢Ú¯Û’ Ø®Ø¯Ù…Øª Ú©Ø±Ù†Û’ ÙˆØ§Ù„Ø§ Ø§ÛŒÚ© Ù†Ù…Ø§ÛŒØ§Úº Ø³Ø±Ú©Ø§Ø±ÛŒ Ø§Ø¯Ø§Ø±Û Ø¨Ù† Ú†Ú©Ø§ ÛÛ’Û”",
  "Mission and Vision": "Ù…Ø´Ù† Ø§ÙˆØ± ÙˆÚ˜Ù†",
  "We are committed to quality education, research, and character-building for a better society.":
    "ÛÙ… Ø¨ÛØªØ± Ù…Ø¹Ø§Ø´Ø±Û’ Ú©Û’ Ù„ÛŒÛ’ Ù…Ø¹ÛŒØ§Ø±ÛŒ ØªØ¹Ù„ÛŒÙ…ØŒ ØªØ­Ù‚ÛŒÙ‚ Ø§ÙˆØ± Ú©Ø±Ø¯Ø§Ø± Ø³Ø§Ø²ÛŒ Ú©Û’ Ù„ÛŒÛ’ Ù¾Ø±Ø¹Ø²Ù… ÛÛŒÚºÛ”",
  "About University": "Ø¬Ø§Ù…Ø¹Û Ú©Û’ Ø¨Ø§Ø±Û’ Ù…ÛŒÚº",
  "Established in 2010, the public-sector University of Swat was created to expand access to higher education in the Swat Valley and across Pakistan. From its first seven disciplines, the university has grown to offer 22 teaching departments and 49 academic programs, with its main campus in Charbagh and two sub-campuses.":
    "2010 Ù…ÛŒÚº Ù‚Ø§Ø¦Ù… ÛÙˆÙ†Û’ ÙˆØ§Ù„ÛŒ Ø³Ø±Ú©Ø§Ø±ÛŒ Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Ø§ Ù…Ù‚ØµØ¯ ÙˆØ§Ø¯ÛŒ Ø³ÙˆØ§Øª Ø§ÙˆØ± Ù¾ÙˆØ±Û’ Ù¾Ø§Ú©Ø³ØªØ§Ù† Ù…ÛŒÚº Ø§Ø¹Ù„ÛŒÙ° ØªØ¹Ù„ÛŒÙ… ØªÚ© Ø±Ø³Ø§Ø¦ÛŒ Ú©Ùˆ Ø¨Ú‘Ú¾Ø§Ù†Ø§ ØªÚ¾Ø§Û” Ø§Ù¾Ù†Û’ Ø§Ø¨ØªØ¯Ø§Ø¦ÛŒ Ø³Ø§Øª Ø´Ø¹Ø¨ÙˆÚº Ø³Û’ Ø´Ø±ÙˆØ¹ ÛÙˆ Ú©Ø± ÛŒÛ Ø¬Ø§Ù…Ø¹Û Ø§Ø¨ 22 ØªØ¹Ù„ÛŒÙ…ÛŒ Ø´Ø¹Ø¨Û Ø¬Ø§Øª Ø§ÙˆØ± 49 ØªØ¹Ù„ÛŒÙ…ÛŒ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ù¾ÛŒØ´ Ú©Ø±ØªÛŒ ÛÛ’ØŒ Ø¬Ø³ Ú©Ø§ Ù…Ø±Ú©Ø²ÛŒ Ú©ÛŒÙ…Ù¾Ø³ Ú†Ø§Ø±Ø¨Ø§Øº Ù…ÛŒÚº Ø§ÙˆØ± Ø¯Ùˆ Ø°ÛŒÙ„ÛŒ Ú©ÛŒÙ…Ù¾Ø³ ÛÛŒÚºÛ”",
  "Our home": "ÛÙ…Ø§Ø±Ø§ Ú¯Ú¾Ø±",
  "Rooted in Swat. Open to the world.": "Ø³ÙˆØ§Øª Ù…ÛŒÚº Ø¬Ú‘ÛŒÚºØŒ Ø¯Ù†ÛŒØ§ Ú©Û’ Ù„ÛŒÛ’ Ú©Ú¾Ù„ÛŒ",
  "The main academic campus and university offices are based in Charbagh, Swat.":
    "Ø¬Ø§Ù…Ø¹Û Ú©Ø§ Ù…Ø±Ú©Ø²ÛŒ ØªØ¹Ù„ÛŒÙ…ÛŒ Ú©ÛŒÙ…Ù¾Ø³ Ø§ÙˆØ± Ø§Ù†ØªØ¸Ø§Ù…ÛŒ Ø¯ÙØ§ØªØ± Ú†Ø§Ø±Ø¨Ø§ØºØŒ Ø³ÙˆØ§Øª Ù…ÛŒÚº ÙˆØ§Ù‚Ø¹ ÛÛŒÚºÛ”",
  "Explore our campuses": "ÛÙ…Ø§Ø±Û’ Ú©ÛŒÙ…Ù¾Ø³ Ø¯ÛŒÚ©Ú¾ÛŒÚº",

  // Programs section
  "Discover Our Programs": "ÛÙ…Ø§Ø±Û’ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ø¯Ø±ÛŒØ§ÙØª Ú©Ø±ÛŒÚº",
  "Explore undergraduate, MPhil/MS, and doctoral study options offered across the University of Swat's academic departments.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ ØªØ¹Ù„ÛŒÙ…ÛŒ Ø´Ø¹Ø¨Û Ø¬Ø§Øª Ù…ÛŒÚº Ø§Ù†ÚˆØ±Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ØŒ Ø§ÛŒÙ… ÙÙ„/Ø§ÛŒÙ… Ø§ÛŒØ³ Ø§ÙˆØ± ÚˆØ§Ú©Ù¹Ø±ÛŒÙ¹ Ú©Û’ Ù…ÙˆØ§Ù‚Ø¹ Ø¯ÛŒÚ©Ú¾ÛŒÚºÛ”",
  "Students learning at University of Swat": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù…ÛŒÚº Ø²ÛŒØ±Ù ØªØ¹Ù„ÛŒÙ… Ø·Ù„Ø¨Û",
  "University of Swat admission information": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©ÛŒ Ø¯Ø§Ø®Ù„Û Ù…Ø¹Ù„ÙˆÙ…Ø§Øª",
  "University of Swat students": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø·Ù„Ø¨Û",
  "MS/MPhil": "Ø§ÛŒÙ… Ø§ÛŒØ³/Ø§ÛŒÙ… ÙÙ„",
  BS: "Ø¨ÛŒ Ø§ÛŒØ³",
  ASRB: "Ø§Û’ Ø§ÛŒØ³ Ø¢Ø± Ø¨ÛŒ",
  "Undergraduate Programs": "Ø§Ù†ÚˆØ±Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",
  "MS/MPhil Programs": "Ø§ÛŒÙ… Ø§ÛŒØ³/Ø§ÛŒÙ… ÙÙ„ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",
  "PhD Programs": "Ù¾ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",

  // Research section
  "Research and Innovation": "ØªØ­Ù‚ÛŒÙ‚ Ø§ÙˆØ± Ø¬Ø¯Øª",
  "Office of Research, Innovation and Commercialization (ORIC)":
    "Ø¯ÙØªØ±Ù ØªØ­Ù‚ÛŒÙ‚ØŒ Ø¬Ø¯Øª Ø§ÙˆØ± ØªØ¬Ø§Ø±ØªÛŒ Ú©Ø§Ø±ÛŒ (ORIC)",
  "Research Journals (SUJRIS)": "ØªØ­Ù‚ÛŒÙ‚ÛŒ Ø¬Ø±Ø§Ø¦Ø¯ (SUJRIS)",
  "HEC Funded Research Projects": "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ Ú©Û’ ØªØ¹Ø§ÙˆÙ† Ø³Û’ ØªØ­Ù‚ÛŒÙ‚ÛŒ Ù…Ù†ØµÙˆØ¨Û’",
  "Quality Enhancement Cell (QEC)": "Ù…Ø¹ÛŒØ§Ø± Ø¨ÛØªØ±ÛŒ Ø³ÛŒÙ„ (QEC)",

  // Stats
  "University of Swat at a glance": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ø§ÛŒÚ© Ù†Ø¸Ø± Ù…ÛŒÚº",
  "Teaching Departments": "ØªØ¹Ù„ÛŒÙ…ÛŒ Ø´Ø¹Ø¨Û Ø¬Ø§Øª",
  "Academic Programs": "ØªØ¹Ù„ÛŒÙ…ÛŒ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",
  Students: "Ø·Ù„Ø¨Û",
  "Sub-campuses": "Ø°ÛŒÙ„ÛŒ Ú©ÛŒÙ…Ù¾Ø³",

  // Events
  "Recent Events": "Ø­Ø§Ù„ÛŒÛ ØªÙ‚Ø±ÛŒØ¨Ø§Øª",
  "International Conference: One Planet One Health; Nature, Climate & Humanity":
    "Ø¨ÛŒÙ† Ø§Ù„Ø§Ù‚ÙˆØ§Ù…ÛŒ Ú©Ø§Ù†ÙØ±Ù†Ø³: Ø§ÛŒÚ© Ø³ÛŒØ§Ø±ÛØŒ Ø§ÛŒÚ© ØµØ­ØªØ› ÙØ·Ø±ØªØŒ Ø¢Ø¨ Ùˆ ÛÙˆØ§ Ø§ÙˆØ± Ø§Ù†Ø³Ø§Ù†ÛŒØª",
  "Seminar on Anti Drug Awareness": "Ù…Ù†Ø´ÛŒØ§Øª Ú©Û’ Ø®Ù„Ø§Ù Ø¢Ú¯Ø§ÛÛŒ Ù¾Ø± Ø³ÛŒÙ…ÛŒÙ†Ø§Ø±",
  'University of Swat Joins Hands with NCHD for "Each One Teach One"':
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù†Û’ Ø§ÛŒÙ† Ø³ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ú©Û’ Ø³Ø§ØªÚ¾ â€™ÛØ± Ø§ÛŒÚ©ØŒ Ø§ÛŒÚ© Ú©Ùˆ Ù¾Ú‘Ú¾Ø§Ø¦Û’â€˜ Ú©Û’ Ù„ÛŒÛ’ ØªØ¹Ø§ÙˆÙ† Ú©ÛŒØ§",
  'One-Day Seminar on "Robot Trader: Algorithmic Trading for a Smarter Financial Future"':
    "Ø§ÛŒÚ© Ø±ÙˆØ²Û Ø³ÛŒÙ…ÛŒÙ†Ø§Ø±: â€™Ø±ÙˆØ¨ÙˆÙ¹ Ù¹Ø±ÛŒÚˆØ±: Ø²ÛŒØ§Ø¯Û ÛÙˆØ´ÛŒØ§Ø± Ù…Ø§Ù„ÛŒ Ù…Ø³ØªÙ‚Ø¨Ù„ Ú©Û’ Ù„ÛŒÛ’ Ø§Ù„Ú¯ÙˆØ±ØªÚ¾Ù…Ú© Ù¹Ø±ÛŒÚˆÙ†Ú¯â€˜",
  "MoU with Sri Lankan NIIBS on Gandhara Civilization":
    "Ú¯Ù†Ø¯Ú¾Ø§Ø±Ø§ ØªÛØ°ÛŒØ¨ Ù¾Ø± Ø³Ø±ÛŒ Ù„Ù†Ú©Ø§ Ú©Û’ Ø§ÛŒÙ† Ø¢Ø¦ÛŒ Ø¨ÛŒ Ø§ÛŒØ³ Ú©Û’ Ø³Ø§ØªÚ¾ Ù…ÙØ§ÛÙ…Øª Ú©ÛŒ ÛŒØ§Ø¯Ø¯Ø§Ø´Øª",
  "University of Swat Solarization Project Launch": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø³ÙˆÙ„Ø±Ø§Ø¦Ø²ÛŒØ´Ù† Ù…Ù†ØµÙˆØ¨Û’ Ú©Ø§ Ø¢ØºØ§Ø²",

  // News
  "University of Swat Signs MoU with Helping Hand for Relief and Development (HHRD)":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù†Û’ ÛÛŒÙ„Ù¾Ù†Ú¯ ÛÛŒÙ†Úˆ ÙØ§Ø± Ø±ÛŒÙ„ÛŒÙ Ø§ÛŒÙ†Úˆ ÚˆÙˆÛŒÙ„Ù¾Ù…Ù†Ù¹ (HHRD) Ú©Û’ Ø³Ø§ØªÚ¾ Ù…ÙØ§ÛÙ…Øª Ú©ÛŒ ÛŒØ§Ø¯Ø¯Ø§Ø´Øª Ù¾Ø± Ø¯Ø³ØªØ®Ø· Ú©ÛŒÛ’",
  "The partnership is intended to create student volunteer, internship, leadership, and community-service opportunities.":
    "Ø§Ø³ Ø´Ø±Ø§Ú©Øª Ø¯Ø§Ø±ÛŒ Ú©Ø§ Ù…Ù‚ØµØ¯ Ø·Ù„Ø¨Û Ú©Û’ Ù„ÛŒÛ’ Ø±Ø¶Ø§Ú©Ø§Ø±Ø§Ù†Û Ø®Ø¯Ù…ØªØŒ Ø§Ù†Ù¹Ø±Ù†Ø´Ù¾ØŒ Ù‚ÛŒØ§Ø¯Øª Ø§ÙˆØ± Ú©Ù…ÛŒÙˆÙ†Ù¹ÛŒ Ø³Ø±ÙˆØ³ Ú©Û’ Ù…ÙˆØ§Ù‚Ø¹ Ù¾ÛŒØ¯Ø§ Ú©Ø±Ù†Ø§ ÛÛ’Û”",
  "Sustained Effort, Courage and Honesty Are Essential for a Bright Future: Dr. Syed Aamer Abdullah":
    "Ø±ÙˆØ´Ù† Ù…Ø³ØªÙ‚Ø¨Ù„ Ú©Û’ Ù„ÛŒÛ’ Ù…Ø³Ù„Ø³Ù„ Ù…Ø­Ù†ØªØŒ ÛÙ…Øª Ø§ÙˆØ± Ø¯ÛŒØ§Ù†Øª Ø¶Ø±ÙˆØ±ÛŒ ÛÛ’: ÚˆØ§Ú©Ù¹Ø± Ø³ÛŒØ¯ Ø¹Ø§Ù…Ø± Ø¹Ø¨Ø¯Ø§Ù„Ù„Û",
  "At a student session at the University of Swat, the Higher Education Advisor spoke about persistence, curiosity, resilience, and collaboration.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù…ÛŒÚº Ø·Ù„Ø¨Û Ú©Û’ Ø§ÛŒÚ© Ø§Ø¬Ù„Ø§Ø³ Ù…ÛŒÚº ÛØ§Ø¦Ø± Ø§ÛŒØ¬ÙˆÚ©ÛŒØ´Ù† Ø§ÛŒÚˆÙˆØ§Ø¦Ø²Ø± Ù†Û’ Ù…Ø³Ù„Ø³Ù„ Ú©ÙˆØ´Ø´ØŒ ØªØ¬Ø³Ø³ØŒ ÛÙ…Øª Ø§ÙˆØ± Ø¨Ø§ÛÙ…ÛŒ ØªØ¹Ø§ÙˆÙ† Ù¾Ø± Ø¨Ø§Øª Ú©ÛŒÛ”",
  "University of Swat and House of Commons Academy partner on digital civil services preparation":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ø§ÙˆØ± ÛØ§Ø¤Ø³ Ø¢Ù Ú©Ø§Ù…Ù†Ø² Ø§Ú©ÛŒÚˆÙ…ÛŒ ÚˆÛŒØ¬ÛŒÙ¹Ù„ Ø³ÙˆÙ„ Ø³Ø±ÙˆØ³Ø² Ú©ÛŒ ØªÛŒØ§Ø±ÛŒ Ù…ÛŒÚº Ø´Ø±Ø§Ú©Øª Ø¯Ø§Ø±",
  "The announced agreement will establish a university-based digital preparation program with accessible online coaching and specialist lectures.":
    "Ø§Ø¹Ù„Ø§Ù† Ú©Ø±Ø¯Û Ù…Ø¹Ø§ÛØ¯Û’ Ú©Û’ ØªØ­Øª Ø¬Ø§Ù…Ø¹Û Ù…ÛŒÚº ÚˆÛŒØ¬ÛŒÙ¹Ù„ ØªÛŒØ§Ø±ÛŒ Ú©Ø§ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ù‚Ø§Ø¦Ù… ÛÙˆÚ¯Ø§ Ø¬Ø³ Ù…ÛŒÚº Ø¢Ù† Ù„Ø§Ø¦Ù† Ú©ÙˆÚ†Ù†Ú¯ Ø§ÙˆØ± Ù…Ø§ÛØ±ÛŒÙ† Ú©Û’ Ù„ÛŒÚ©Ú†Ø±Ø² Ø¯Ø³ØªÛŒØ§Ø¨ ÛÙˆÚº Ú¯Û’Û”",
  "University of Swat holds anti-drug awareness seminar":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù†Û’ Ù…Ù†Ø´ÛŒØ§Øª Ú©Û’ Ø®Ù„Ø§Ù Ø¢Ú¯Ø§ÛÛŒ Ø³ÛŒÙ…ÛŒÙ†Ø§Ø± Ù…Ù†Ø¹Ù‚Ø¯ Ú©ÛŒØ§",
  "The Office of the Provost and District Youth Affairs, Swat, held an awareness seminar for students at the university's Theatre Hall.":
    "Ø¯ÙØªØ±Ù Ù¾Ø±ÙˆÙˆØ³Ù¹ Ø§ÙˆØ± Ø¶Ù„Ø¹ÛŒ Ø§Ù…ÙˆØ±Ù Ù†ÙˆØ¬ÙˆØ§Ù†Ø§Ù† Ø³ÙˆØ§Øª Ù†Û’ Ø¬Ø§Ù…Ø¹Û Ú©Û’ ØªÚ¾ÛŒÙ¹Ø± ÛØ§Ù„ Ù…ÛŒÚº Ø·Ù„Ø¨Û Ú©Û’ Ù„ÛŒÛ’ Ø¢Ú¯Ø§ÛÛŒ Ø³ÛŒÙ…ÛŒÙ†Ø§Ø± Ù…Ù†Ø¹Ù‚Ø¯ Ú©ÛŒØ§Û”",
  "University of Swat and NCHD launch â€œEach One Teach Oneâ€ literacy initiative":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ø§ÙˆØ± Ø§ÛŒÙ† Ø³ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ù†Û’ â€™ÛØ± Ø§ÛŒÚ©ØŒ Ø§ÛŒÚ© Ú©Ùˆ Ù¾Ú‘Ú¾Ø§Ø¦Û’â€˜ Ø®ÙˆØ§Ù†Ø¯Ú¯ÛŒ Ù…ÛÙ… Ú©Ø§ Ø¢ØºØ§Ø² Ú©ÛŒØ§",
  "The agreement with the National Commission for Human Development will involve university students in a literacy initiative.":
    "Ù†ÛŒØ´Ù†Ù„ Ú©Ù…ÛŒØ´Ù† ÙØ§Ø± ÛÛŒÙˆÙ…Ù† ÚˆÛŒÙˆÙ„Ù¾Ù…Ù†Ù¹ Ú©Û’ Ø³Ø§ØªÚ¾ Ù…Ø¹Ø§ÛØ¯Û’ Ú©Û’ ØªØ­Øª Ø¬Ø§Ù…Ø¹Û Ú©Û’ Ø·Ù„Ø¨Û Ø®ÙˆØ§Ù†Ø¯Ú¯ÛŒ Ù…ÛÙ… Ù…ÛŒÚº Ø­ØµÛ Ù„ÛŒÚº Ú¯Û’Û”",

  // Life section
  "Life at the University of Swat": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù…ÛŒÚº Ø²Ù†Ø¯Ú¯ÛŒ",
  "Watch more videos": "Ù…Ø²ÛŒØ¯ ÙˆÛŒÚˆÛŒÙˆØ² Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "University of Swat Sports Gala tug-of-war": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ø§Ø³Ù¾ÙˆØ±Ù¹Ø³ Ú¯Ø§Ù„Ø§ Ú©ÛŒ Ø±Ø³ÛŒ Ú©Ø´ÛŒ",
  "University of Swat student and campus video 2": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø·Ù„Ø¨Û Ø§ÙˆØ± Ú©ÛŒÙ…Ù¾Ø³ Ú©ÛŒ ÙˆÛŒÚˆÛŒÙˆ 2",
  "University of Swat student and campus video 3": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø·Ù„Ø¨Û Ø§ÙˆØ± Ú©ÛŒÙ…Ù¾Ø³ Ú©ÛŒ ÙˆÛŒÚˆÛŒÙˆ 3",
  "University of Swat student and campus video 4": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø·Ù„Ø¨Û Ø§ÙˆØ± Ú©ÛŒÙ…Ù¾Ø³ Ú©ÛŒ ÙˆÛŒÚˆÛŒÙˆ 4",

  // Alumni
  Alumni: "Ø³Ø§Ø¨Ù‚ Ø·Ù„Ø¨Û",
  "Our Alumni": "ÛÙ…Ø§Ø±Û’ Ø³Ø§Ø¨Ù‚ Ø·Ù„Ø¨Û",
  "Discover More Alumni": "Ù…Ø²ÛŒØ¯ Ø³Ø§Ø¨Ù‚ Ø·Ù„Ø¨Û Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "Previous alumni": "Ù¾Ú†Ú¾Ù„Û’ Ø³Ø§Ø¨Ù‚ Ø·Ù„Ø¨Û",
  "Next alumni": "Ø§Ú¯Ù„Û’ Ø³Ø§Ø¨Ù‚ Ø·Ù„Ø¨Û",

  // Color switcher
  "Color Switcher": "Ú©Ù„Ø± Ø³ÙˆØ¦Ú†Ø±",
  "Open color switcher": "Ú©Ù„Ø± Ø³ÙˆØ¦Ú†Ø± Ú©Ú¾ÙˆÙ„ÛŒÚº",
  "Close color switcher": "Ú©Ù„Ø± Ø³ÙˆØ¦Ú†Ø± Ø¨Ù†Ø¯ Ú©Ø±ÛŒÚº",
  "Select color": "Ø±Ù†Ú¯ Ù…Ù†ØªØ®Ø¨ Ú©Ø±ÛŒÚº",
  "Pause events carousel": "ایونٹس کیروسل روکیں",
  "Play events carousel": "ایونٹس کیروسل چلائیں",
  "Muhammad Anas": "Ù…Ø­Ù…Ø¯ Ø§Ù†Ø³",
  "BS Computer Science Graduate": "Ø¨ÛŒ Ø§ÛŒØ³ Ú©Ù…Ù¾ÛŒÙˆÙ¹Ø± Ø³Ø§Ø¦Ù†Ø³ Ú©Û’ ÙØ§Ø±Øº Ø§Ù„ØªØ­ØµÛŒÙ„",
  "The University of Swat gave me the foundation to think critically, build practical skills, and pursue my goals with confidence.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù†Û’ Ù…Ø¬Ú¾Û’ ØªÙ†Ù‚ÛŒØ¯ÛŒ Ø³ÙˆÚ†ØŒ Ø¹Ù…Ù„ÛŒ Ù…ÛØ§Ø±ØªÛŒÚº Ø§ÙˆØ± Ø§Ø¹ØªÙ…Ø§Ø¯ Ú©Û’ Ø³Ø§ØªÚ¾ Ø§Ù¾Ù†Û’ Ù…Ù‚Ø§ØµØ¯ Ú©Û’ Ø­ØµÙˆÙ„ Ú©ÛŒ Ø¨Ù†ÛŒØ§Ø¯ ÙØ±Ø§ÛÙ… Ú©ÛŒÛ”",
  "Ayesha Rahman": "Ø¹Ø§Ø¦Ø´Û Ø±Ø­Ù…Ø§Ù†",
  "MPhil Education Graduate": "Ø§ÛŒÙ… ÙÙ„ ØªØ¹Ù„ÛŒÙ… Ú©ÛŒ ÙØ§Ø±Øº Ø§Ù„ØªØ­ØµÛŒÙ„",
  "My time at the university shaped my academic journey and inspired me to contribute meaningfully to my community through education.":
    "Ø¬Ø§Ù…Ø¹Û Ù…ÛŒÚº Ù…ÛŒØ±Û’ ÙˆÙ‚Øª Ù†Û’ Ù…ÛŒØ±Û’ ØªØ¹Ù„ÛŒÙ…ÛŒ Ø³ÙØ± Ú©Ùˆ ØªØ´Ú©ÛŒÙ„ Ø¯ÛŒØ§ Ø§ÙˆØ± Ù…Ø¬Ú¾Û’ ØªØ¹Ù„ÛŒÙ… Ú©Û’ Ø°Ø±ÛŒØ¹Û’ Ø§Ù¾Ù†ÛŒ Ø¨Ø±Ø§Ø¯Ø±ÛŒ Ú©Û’ Ù„ÛŒÛ’ Ø¨Ø§Ù…Ø¹Ù†ÛŒ Ú©Ø±Ø¯Ø§Ø± Ø§Ø¯Ø§ Ú©Ø±Ù†Û’ Ú©ÛŒ ØªØ±ØºÛŒØ¨ Ø¯ÛŒÛ”",
  "Sanaullah Khan": "Ø«Ù†Ø§Ø¡ Ø§Ù„Ù„Û Ø®Ø§Ù†",
  "BS Economics Graduate": "Ø¨ÛŒ Ø§ÛŒØ³ Ù…Ø¹Ø§Ø´ÛŒØ§Øª Ú©Û’ ÙØ§Ø±Øº Ø§Ù„ØªØ­ØµÛŒÙ„",
  "The supportive faculty and learning environment at University of Swat prepared me for professional challenges and lifelong growth.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ù…Ø¹Ø§ÙˆÙ† Ø§Ø³Ø§ØªØ°Û Ø§ÙˆØ± ØªØ¹Ù„ÛŒÙ…ÛŒ Ù…Ø§Ø­ÙˆÙ„ Ù†Û’ Ù…Ø¬Ú¾Û’ Ù¾ÛŒØ´Û ÙˆØ±Ø§Ù†Û Ú†ÛŒÙ„Ù†Ø¬Ø² Ø§ÙˆØ± Ø²Ù†Ø¯Ú¯ÛŒ Ø¨Ú¾Ø± Ú©ÛŒ ØªØ±Ù‚ÛŒ Ú©Û’ Ù„ÛŒÛ’ ØªÛŒØ§Ø± Ú©ÛŒØ§Û”",
  "Hira Bibi": "Ø­Ø±Ø§ Ø¨ÛŒ Ø¨ÛŒ",
  "BS Botany Graduate": "Ø¨ÛŒ Ø§ÛŒØ³ Ù†Ø¨Ø§ØªÛŒØ§Øª Ú©ÛŒ ÙØ§Ø±Øº Ø§Ù„ØªØ­ØµÛŒÙ„",
  "University of Swat helped me discover my potential and gave me the confidence to take on new academic and professional opportunities.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ù†Û’ Ù…Ø¬Ú¾Û’ Ø§Ù¾Ù†ÛŒ ØµÙ„Ø§Ø­ÛŒØª Ú©Ùˆ Ù¾ÛÚ†Ø§Ù†Ù†Û’ Ø§ÙˆØ± Ù†Ø¦Û’ ØªØ¹Ù„ÛŒÙ…ÛŒ Ùˆ Ù¾ÛŒØ´Û ÙˆØ±Ø§Ù†Û Ù…ÙˆØ§Ù‚Ø¹ Ù‚Ø¨ÙˆÙ„ Ú©Ø±Ù†Û’ Ú©Ø§ Ø§Ø¹ØªÙ…Ø§Ø¯ Ø¯ÛŒØ§Û”",
  "Fazal Karim": "ÙØ¶Ù„ Ú©Ø±ÛŒÙ…",
  "MPhil Management Sciences Graduate": "Ø§ÛŒÙ… ÙÙ„ Ù…ÛŒÙ†Ø¬Ù…Ù†Ù¹ Ø³Ø§Ø¦Ù†Ø³Ø² Ú©Û’ ÙØ§Ø±Øº Ø§Ù„ØªØ­ØµÛŒÙ„",
  "The guidance from faculty and the values I learned at University of Swat continue to shape my career and leadership journey.":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø§Ø³Ø§ØªØ°Û Ú©ÛŒ Ø±ÛÙ†Ù…Ø§Ø¦ÛŒ Ø§ÙˆØ± ÛŒÛØ§Úº Ø³ÛŒÚ©Ú¾ÛŒ Ú¯Ø¦ÛŒ Ø§Ù‚Ø¯Ø§Ø± Ø¢Ø¬ Ø¨Ú¾ÛŒ Ù…ÛŒØ±Û’ Ú©ÛŒØ±ÛŒØ¦Ø± Ø§ÙˆØ± Ù‚ÛŒØ§Ø¯Øª Ú©Û’ Ø³ÙØ± Ú©Ùˆ ØªØ´Ú©ÛŒÙ„ Ø¯Û’ Ø±ÛÛŒ ÛÛŒÚºÛ”",

  // Vice Chancellor
  "Vice Chancellor's Message": "ÙˆØ§Ø¦Ø³ Ú†Ø§Ù†Ø³Ù„Ø± Ú©Ø§ Ù¾ÛŒØºØ§Ù…",
  "Prof. Dr. Husnul Amin": "Ù¾Ø±ÙˆÙÛŒØ³Ø± ÚˆØ§Ú©Ù¹Ø± Ø­Ø³Ù† Ø§Ù„Ø§Ù…ÛŒÙ†",
  "Vice Chancellor, University of Swat": "ÙˆØ§Ø¦Ø³ Ú†Ø§Ù†Ø³Ù„Ø±ØŒ Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª",
  "It is with immense pride, humility, and a profound sense of responsibility that I assume the office of Vice Chancellor of the University of Swat. I am honored to serve this distinguished institution at a pivotal moment in its journey and look forward to working collectively with our students, faculty, staff, alumni, partners, and stakeholders to shape a future defined by excellence, innovation, and impact.":
    "Ù…Ø¬Ú¾Û’ Ø§Ù†ØªÛØ§Ø¦ÛŒ ÙØ®Ø±ØŒ Ø¹Ø§Ø¬Ø²ÛŒ Ø§ÙˆØ± Ú¯ÛØ±Û’ Ø§Ø­Ø³Ø§Ø³Ù Ø°Ù…Û Ø¯Ø§Ø±ÛŒ Ú©Û’ Ø³Ø§ØªÚ¾ Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ ÙˆØ§Ø¦Ø³ Ú†Ø§Ù†Ø³Ù„Ø± Ú©Ø§ Ø¹ÛØ¯Û Ø³Ù†Ø¨Ú¾Ø§Ù„Ù†Û’ Ú©Ø§ Ù…ÙˆÙ‚Ø¹ Ù…Ù„Ø§ ÛÛ’Û” Ù…Ø¬Ú¾Û’ Ø§Ø³ Ù…Ø¹Ø²Ø² Ø§Ø¯Ø§Ø±Û’ Ú©ÛŒ Ø®Ø¯Ù…Øª Ú©Ø±Ù†Û’ Ù¾Ø± ÙØ®Ø± ÛÛ’ Ø§ÙˆØ± Ù…ÛŒÚº Ø·Ù„Ø¨ÛØŒ Ø§Ø³Ø§ØªØ°ÛØŒ Ø¹Ù…Ù„ÛØŒ Ø³Ø§Ø¨Ù‚ Ø·Ù„Ø¨ÛØŒ Ø´Ø±Ø§Ú©Øª Ø¯Ø§Ø±ÙˆÚº Ø§ÙˆØ± Ù…ØªØ¹Ù„Ù‚Û Ø§ÙØ±Ø§Ø¯ Ú©Û’ Ø³Ø§ØªÚ¾ Ù…Ù„ Ú©Ø± Ø¨ÛØªØ±ÛŒÙ† Ù…Ø¹ÛŒØ§Ø±ØŒ Ø¬Ø¯Øª Ø§ÙˆØ± Ù…Ø«Ø¨Øª Ø§Ø«Ø±Ø§Øª Ù¾Ø± Ù…Ø¨Ù†ÛŒ Ù…Ø³ØªÙ‚Ø¨Ù„ Ú©ÛŒ ØªØ´Ú©ÛŒÙ„ Ú©Û’ Ù„ÛŒÛ’ Ú©Ø§Ù… Ú©Ø±Ù†Û’ Ú©Ø§ Ù…Ù†ØªØ¸Ø± ÛÙˆÚºÛ”",

  // Announcements / tabs
  "Announcements / Jobs / Tenders": "Ø§Ø¹Ù„Ø§Ù†Ø§Øª / Ù†ÙˆÚ©Ø±ÛŒØ§Úº / Ù¹ÛŒÙ†ÚˆØ±Ø²",
  Jobs: "Ù†ÙˆÚ©Ø±ÛŒØ§Úº",
  Tenders: "Ù¹ÛŒÙ†ÚˆØ±Ø²",
  "HEC DLSEI 3.0 â€“ Cohort 4": "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ ÚˆÛŒ Ø§ÛŒÙ„ Ø§ÛŒØ³ Ø§ÛŒ Ø¢Ø¦ÛŒ 3.0 â€“ Ú©ÙˆÛÙˆØ±Ù¹ 4",
  "ORIC training and research announcements": "Ø§ÙˆØ±Ú© Ú©Û’ ØªØ±Ø¨ÛŒØªÛŒ Ø§ÙˆØ± ØªØ­Ù‚ÛŒÙ‚ÛŒ Ø§Ø¹Ù„Ø§Ù†Ø§Øª",
  "Research Assistant in HEC-NRPU Funded Research Project":
    "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ-Ø§ÛŒÙ† Ø¢Ø± Ù¾ÛŒ ÛŒÙˆ Ú©Û’ ØªØ¹Ø§ÙˆÙ† Ø³Û’ ØªØ­Ù‚ÛŒÙ‚ÛŒ Ù…Ù†ØµÙˆØ¨Û’ Ù…ÛŒÚº Ø±ÛŒØ³Ø±Ú† Ø§Ø³Ø³Ù¹Ù†Ù¹",
  "Walk-in interview notices": "ÙˆØ§Ú© Ø§ÙÙ† Ø§Ù†Ù¹Ø±ÙˆÛŒÙˆ Ú©Û’ Ø§Ø¹Ù„Ø§Ù†Ø§Øª",
  "Other University job vacancies": "Ø¬Ø§Ù…Ø¹Û Ù…ÛŒÚº Ø¯ÛŒÚ¯Ø± Ø¢Ø³Ø§Ù…ÛŒØ§Úº",
  "GPC meeting for tender No. 32992": "Ù¹ÛŒÙ†ÚˆØ± Ù†Ù…Ø¨Ø± 32992 Ú©Û’ Ù„ÛŒÛ’ Ø¬ÛŒ Ù¾ÛŒ Ø³ÛŒ Ø§Ø¬Ù„Ø§Ø³",
  "Procurement of answer books and continuation sheets": "Ø¬ÙˆØ§Ø¨ÛŒ Ú©Ø§Ù¾ÛŒÙˆÚº Ø§ÙˆØ± Ø§Ø¶Ø§ÙÛŒ ÙˆØ±Ù‚ÙˆÚº Ú©ÛŒ Ø®Ø±ÛŒØ¯Ø§Ø±ÛŒ",
  "Procurement notices": "Ø®Ø±ÛŒØ¯Ø§Ø±ÛŒ Ú©Û’ Ø§Ø¹Ù„Ø§Ù†Ø§Øª",

  // Quick access
  "University services": "Ø¬Ø§Ù…Ø¹Û Ú©ÛŒ Ø®Ø¯Ù…Ø§Øª",
  "Quick Access": "ÙÙˆØ±ÛŒ Ø±Ø³Ø§Ø¦ÛŒ",
  "Administrative Offices": "Ø§Ù†ØªØ¸Ø§Ù…ÛŒ Ø¯ÙØ§ØªØ±",
  Examinations: "Ø§Ù…ØªØ­Ø§Ù†Ø§Øª",
  "Quality Enhancement Cell": "Ù…Ø¹ÛŒØ§Ø± Ø¨ÛØªØ±ÛŒ Ø³ÛŒÙ„",
  ORIC: "Ø§ÙˆØ±Ú©",
  "Main Campus": "Ù…Ø±Ú©Ø²ÛŒ Ú©ÛŒÙ…Ù¾Ø³",
  "Women Campus": "Ø®ÙˆØ§ØªÛŒÙ† Ú©ÛŒÙ…Ù¾Ø³",

  // Footer badge
  "Recognized by": "ØªØ³Ù„ÛŒÙ… Ø´Ø¯Û Ø§Ø²",
  HEC: "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ",
  "Higher Education Commission": "ÛØ§Ø¦Ø± Ø§ÛŒØ¬ÙˆÚ©ÛŒØ´Ù† Ú©Ù…ÛŒØ´Ù†",
  "HEC Recognition and Quality Enhancement Cell":
    "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ Ú©ÛŒ Ù…Ù†Ø¸ÙˆØ±ÛŒ Ø§ÙˆØ± Ù…Ø¹ÛŒØ§Ø± Ø¨ÛØªØ±ÛŒ Ø³ÛŒÙ„",
  "Quality assured by": "Ù…Ø¹ÛŒØ§Ø± Ú©ÛŒ ØªØµØ¯ÛŒÙ‚ Ø§Ø²",
  QEC: "Ú©ÛŒÙˆ Ø§ÛŒ Ø³ÛŒ",

  // Footer
  "Subscribe to the official University of Swat newsletter":
    "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø³Ø±Ú©Ø§Ø±ÛŒ Ù†ÛŒÙˆØ² Ù„ÛŒÙ¹Ø± Ú©ÛŒ Ø±Ú©Ù†ÛŒØª Ø­Ø§ØµÙ„ Ú©Ø±ÛŒÚº",
  "Faculties & Departments": "ÙÛŒÚ©Ù„Ù¹ÛŒØ² Ø§ÙˆØ± Ø´Ø¹Ø¨Û Ø¬Ø§Øª",
  "Religious, Languages, Humanities & Legal Studies":
    "Ù…Ø°ÛØ¨ÛŒØŒ Ù„Ø³Ø§Ù†ÛŒØŒ Ø§Ù†Ø³Ø§Ù†ÛŒ Ø§ÙˆØ± Ù‚Ø§Ù†ÙˆÙ†ÛŒ Ø¹Ù„ÙˆÙ…",
  "Physical, Numerical & Computational Sciences":
    "Ø·Ø¨ÛŒØ¹ÛŒØŒ Ø¹Ø¯Ø¯ÛŒ Ø§ÙˆØ± Ú©Ù…Ù¾ÛŒÙˆÙ¹ÛŒØ´Ù†Ù„ Ø¹Ù„ÙˆÙ…",
  "Management, Art & Social Sciences": "Ø§Ù†ØªØ¸Ø§Ù…ØŒ ÙÙ†ÙˆÙ† Ø§ÙˆØ± Ø³Ù…Ø§Ø¬ÛŒ Ø¹Ù„ÙˆÙ…",
  "Biological & Chemical Sciences": "Ø­ÛŒØ§ØªÛŒØ§ØªÛŒ Ø§ÙˆØ± Ú©ÛŒÙ…ÛŒØ§Ø¦ÛŒ Ø¹Ù„ÙˆÙ…",
  "Allied Health Sciences": "Ø§Ù„Ø§Ø¦ÛŒÚˆ ÛÛŒÙ„ØªÚ¾ Ø³Ø§Ø¦Ù†Ø³Ø²",
  Hunerkada: "ÛÙ†Ø±Ú©Ø¯Û",
  "Research Centres": "ØªØ­Ù‚ÛŒÙ‚ÛŒ Ù…Ø±Ø§Ú©Ø²",
  "SUJRIS Journal": "Ù…Ø¬Ù„Ø© SUJRIS",
  "Useful Links": "Ù…ÙÛŒØ¯ Ø±ÙˆØ§Ø¨Ø·",
  "University History": "Ø¬Ø§Ù…Ø¹Û Ú©ÛŒ ØªØ§Ø±ÛŒØ®",
  "Submit a Complaint": "Ø´Ú©Ø§ÛŒØª Ø¯Ø±Ø¬ Ú©Ø±ÛŒÚº",
  "Report an Issue": "Ù…Ø³Ø¦Ù„Û Ø±Ù¾ÙˆØ±Ù¹ Ú©Ø±ÛŒÚº",
  "Cookies Policy": "Ú©ÙˆÚ©ÛŒØ² Ù¾Ø§Ù„ÛŒØ³ÛŒ",
  "Privacy Policy": "Ø±Ø§Ø²Ø¯Ø§Ø±ÛŒ Ú©ÛŒ Ù¾Ø§Ù„ÛŒØ³ÛŒ",
  "Â© 2026 All rights reserved to University of Swat.":
    "Â© 2026 Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ ØªÙ…Ø§Ù… Ø­Ù‚ÙˆÙ‚ Ù…Ø­ÙÙˆØ¸ ÛÛŒÚºÛ”",

  // Admissions (home banner)
  Admissions: "Ø¯Ø§Ø®Ù„Û’",
  "Your Journey Towards Academic Excellence Starts Here!":
    "ØªØ¹Ù„ÛŒÙ…ÛŒ Ø¨ÛØªØ±ÛŒÙ† Ú©ÛŒ Ø·Ø±Ù Ø¢Ù¾ Ú©Ø§ Ø³ÙØ± ÛŒÛØ§Úº Ø³Û’ Ø´Ø±ÙˆØ¹ ÛÙˆØªØ§ ÛÛ’!",
  Undergraduate: "Ø§Ù†ÚˆØ±Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹",
  Masters: "Ù…Ø§Ø³Ù¹Ø±Ø²",
  PhD: "Ù¾ÛŒ Ø§ÛŒÚ† ÚˆÛŒ",
  "BS Programs": "Ø¨ÛŒ Ø§ÛŒØ³ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",
  "Doctoral Programs": "ÚˆØ§Ú©Ù¹Ø±ÛŒÙ¹ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",
  "Follow the requirements published for your programme and admission intake.":
    "Ø§Ù¾Ù†Û’ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ø§ÙˆØ± Ø¯Ø§Ø®Ù„Û Ø¨ÛŒÚ† Ú©Û’ Ù„ÛŒÛ’ Ø¬Ø§Ø±ÛŒ Ú©Ø±Ø¯Û ØªÙ‚Ø§Ø¶ÙˆÚº Ú©ÛŒ Ù¾ÛŒØ±ÙˆÛŒ Ú©Ø±ÛŒÚºÛ”",
  "Official University of Swat information": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©ÛŒ Ø³Ø±Ú©Ø§Ø±ÛŒ Ù…Ø¹Ù„ÙˆÙ…Ø§Øª",
  "Find the program that fits your goals": "Ø§Ù¾Ù†Û’ Ù…Ù‚Ø§ØµØ¯ Ú©Û’ Ù…Ø·Ø§Ø¨Ù‚ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚº",
  "Explore programs": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "Read official notice": "Ø³Ø±Ú©Ø§Ø±ÛŒ Ø§Ø¹Ù„Ø§Ù† Ù¾Ú‘Ú¾ÛŒÚº",
  "How to apply": "Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ú©ÛŒØ³Û’ Ø¯ÛŒÚº",
  "Admission process": "Ø¯Ø§Ø®Ù„Û Ø¹Ù…Ù„",
  "Check eligibility": "Ø§ÛÙ„ÛŒØª Ú†ÛŒÚ© Ú©Ø±ÛŒÚº",
  "Prepare documents": "Ø¯Ø³ØªØ§ÙˆÛŒØ²Ø§Øª ØªÛŒØ§Ø± Ú©Ø±ÛŒÚº",
  "Submit application": "Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø¬Ù…Ø¹ Ú©Ø±ÙˆØ§Ø¦ÛŒÚº",
  "Complete admission": "Ø¯Ø§Ø®Ù„Û Ù…Ú©Ù…Ù„ Ú©Ø±ÛŒÚº",
  "Selection, tests, and interviews are determined by the current official notice for each programme and level. Do not apply postgraduate test rules to undergraduate admissions.":
    "Ø§Ù†ØªØ®Ø§Ø¨ØŒ Ù¹ÛŒØ³Ù¹ Ø§ÙˆØ± Ø§Ù†Ù¹Ø±ÙˆÛŒÙˆ ÛØ± Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ø§ÙˆØ± Ø³Ø·Ø­ Ú©Û’ Ù…ÙˆØ¬ÙˆØ¯Û Ø³Ø±Ú©Ø§Ø±ÛŒ Ø§Ø¹Ù„Ø§Ù† Ú©Û’ Ù…Ø·Ø§Ø¨Ù‚ ÛÙˆØªÛ’ ÛÛŒÚºÛ” Ù¾ÙˆØ³Ù¹ Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ù¹ÛŒØ³Ù¹ Ú©Û’ Ù‚ÙˆØ§Ø¹Ø¯ Ø§Ù†ÚˆØ±Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ø¯Ø§Ø®Ù„ÙˆÚº Ù¾Ø± Ù„Ø§Ú¯Ùˆ Ù†Û Ú©Ø±ÛŒÚºÛ”",
  "Program finder": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… ØªÙ„Ø§Ø´ Ú©Ù†Ù†Ø¯Û",
  "Find your program": "Ø§Ù¾Ù†Ø§ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚº",
  "Degree level": "ÚˆÚ¯Ø±ÛŒ Ú©ÛŒ Ø³Ø·Ø­",
  "All levels": "ØªÙ…Ø§Ù… Ø³Ø·Ø­ÛŒÚº",
  "All departments": "ØªÙ…Ø§Ù… Ø´Ø¹Ø¨Û Ø¬Ø§Øª",
  "Program name": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ú©Ø§ Ù†Ø§Ù…",
  "Search programs": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚº",
  "Clear program filters": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… ÙÙ„Ù¹Ø±Ø² ØµØ§Ù Ú©Ø±ÛŒÚº",
  "About Program": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ú©Û’ Ø¨Ø§Ø±Û’ Ù…ÛŒÚº",
  "BS Admissions": "Ø¨ÛŒ Ø§ÛŒØ³ Ø¯Ø§Ø®Ù„Û’",
  "Check the current undergraduate admission notice": "Ù…ÙˆØ¬ÙˆØ¯Û Ø§Ù†ÚˆØ±Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ø¯Ø§Ø®Ù„Û Ø§Ø¹Ù„Ø§Ù† Ø¯ÛŒÚ©Ú¾ÛŒÚº",
  "BS applicants should review the programme availability, eligibility, selection process, required documents, fees, and deadlines in the official intake notice.":
    "Ø¨ÛŒ Ø§ÛŒØ³ Ú©Û’ Ø§Ù…ÛŒØ¯ÙˆØ§Ø± Ø³Ø±Ú©Ø§Ø±ÛŒ Ø¯Ø§Ø®Ù„Û Ø§Ø¹Ù„Ø§Ù† Ù…ÛŒÚº Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ú©ÛŒ Ø¯Ø³ØªÛŒØ§Ø¨ÛŒØŒ Ø§ÛÙ„ÛŒØªØŒ Ø§Ù†ØªØ®Ø§Ø¨ Ú©Ø§ Ø¹Ù…Ù„ØŒ Ù…Ø·Ù„ÙˆØ¨Û Ø¯Ø³ØªØ§ÙˆÛŒØ²Ø§ØªØŒ ÙÛŒØ³ Ø§ÙˆØ± Ø¢Ø®Ø±ÛŒ ØªØ§Ø±ÛŒØ® Ú©Ø§ Ø¬Ø§Ø¦Ø²Û Ù„ÛŒÚºÛ”",
  Postgraduate: "Ù¾ÙˆØ³Ù¹ Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹",
  "MS/MPhil & PhD Admissions": "Ø§ÛŒÙ… Ø§ÛŒØ³/Ø§ÛŒÙ… ÙÙ„ Ø§ÙˆØ± Ù¾ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ø¯Ø§Ø®Ù„Û’",
  "Programme-specific test requirements": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ú©Û’ Ù…Ø·Ø§Ø¨Ù‚ Ù¹ÛŒØ³Ù¹ Ú©ÛŒ Ø´Ø±Ø§Ø¦Ø·",
  "MS/MPhil and PhD test requirements, subjects, exemptions, and evaluation stages must be confirmed from the relevant current admission notice.":
    "Ø§ÛŒÙ… Ø§ÛŒØ³/Ø§ÛŒÙ… ÙÙ„ Ø§ÙˆØ± Ù¾ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ú©Û’ Ù¹ÛŒØ³Ù¹ Ú©ÛŒ Ø´Ø±Ø§Ø¦Ø·ØŒ Ù…Ø¶Ø§Ù…ÛŒÙ†ØŒ Ø§Ø³ØªØ«Ù†Ø§Ø¦ÛŒÚº Ø§ÙˆØ± Ø¬Ø§Ù†Ú† Ú©Û’ Ù…Ø±Ø§Ø­Ù„ Ù…ØªØ¹Ù„Ù‚Û Ù…ÙˆØ¬ÙˆØ¯Û Ø¯Ø§Ø®Ù„Û Ø§Ø¹Ù„Ø§Ù† Ø³Û’ ØªØµØ¯ÛŒÙ‚ Ú©Ø±ÛŒÚºÛ”",
  "Document checklist": "Ø¯Ø³ØªØ§ÙˆÛŒØ²Ø§Øª Ú©ÛŒ ÙÛØ±Ø³Øª",
  "Prepare your documents": "Ø§Ù¾Ù†ÛŒ Ø¯Ø³ØªØ§ÙˆÛŒØ²Ø§Øª ØªÛŒØ§Ø± Ú©Ø±ÛŒÚº",
  "CNIC or B-Form": "Ø´Ù†Ø§Ø®ØªÛŒ Ú©Ø§Ø±Úˆ ÛŒØ§ Ø¨ ÙØ§Ø±Ù…",
  "Recent photographs": "Ø­Ø§Ù„ÛŒÛ ØªØµØ§ÙˆÛŒØ±",
  "Matric certificate and transcript": "Ù…ÛŒÙ¹Ø±Ú© Ø³Ø±Ù¹ÛŒÙÚ©ÛŒÙ¹ Ø§ÙˆØ± Ù¹Ø±Ø§Ù†Ø³Ú©Ø±Ù¾Ù¹",
  "Intermediate certificate and transcript": "Ø§Ù†Ù¹Ø±Ù…ÛŒÚˆÛŒÙ¹ Ø³Ø±Ù¹ÛŒÙÚ©ÛŒÙ¹ Ø§ÙˆØ± Ù¹Ø±Ø§Ù†Ø³Ú©Ø±Ù¾Ù¹",
  CNIC: "Ø´Ù†Ø§Ø®ØªÛŒ Ú©Ø§Ø±Úˆ",
  "Bachelor's degree and transcript": "Ø¨ÛŒÚ†Ù„Ø± ÚˆÚ¯Ø±ÛŒ Ø§ÙˆØ± Ù¹Ø±Ø§Ù†Ø³Ú©Ø±Ù¾Ù¹",
  "Equivalence certificate, if applicable": "Ù…Ø³Ø§ÙˆÛŒ Ø³Ù†Ø¯ØŒ Ø§Ú¯Ø± Ù‚Ø§Ø¨Ù„Ù Ø§Ø·Ù„Ø§Ù‚ ÛÙˆ",
  "Master's degree and transcript": "Ù…Ø§Ø³Ù¹Ø± ÚˆÚ¯Ø±ÛŒ Ø§ÙˆØ± Ù¹Ø±Ø§Ù†Ø³Ú©Ø±Ù¾Ù¹",
  "Research proposal, where required": "ØªØ­Ù‚ÛŒÙ‚ÛŒ ØªØ¬ÙˆÛŒØ²ØŒ Ø¬ÛØ§Úº Ø¶Ø±ÙˆØ±ÛŒ ÛÙˆ",
  Scholarships: "ÙˆØ¸Ø§Ø¦Ù",
  "Financial assistance": "Ù…Ø§Ù„ÛŒ Ù…Ø¹Ø§ÙˆÙ†Øª",
  "KPEF Merit-cum-Inaffordability Scheme 2025â€“26": "Ú©Û’ Ù¾ÛŒ Ø§ÛŒ Ø§ÛŒÙ Ù…ÛŒØ±Ù¹ Ú©Ù… Ø§Ù†Ø§ÙÙˆØ±ÚˆÛŒØ¨Ù„Ù¹ÛŒ Ø§Ø³Ú©ÛŒÙ… 2025â€“26",
  "The University published this scheme in November 2026. Verify the notice for eligibility and application-window status.":
    "Ø¬Ø§Ù…Ø¹Û Ù†Û’ ÛŒÛ Ø§Ø³Ú©ÛŒÙ… Ù†ÙˆÙ…Ø¨Ø± 2026 Ù…ÛŒÚº Ø¬Ø§Ø±ÛŒ Ú©ÛŒÛ” Ø§ÛÙ„ÛŒØª Ø§ÙˆØ± Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ú©ÛŒ Ù…Ø¯Øª Ú©ÛŒ ØªØµØ¯ÛŒÙ‚ Ø§Ø¹Ù„Ø§Ù† Ø³Û’ Ú©Ø±ÛŒÚºÛ”",
  "HEC Need-Based Scholarships": "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ Ø¶Ø±ÙˆØ±Øª Ù¾Ø± Ù…Ø¨Ù†ÛŒ ÙˆØ¸Ø§Ø¦Ù",
  "HEC need-based schemes are announced through separate University notices. Check the latest announcement before applying.":
    "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ Ú©ÛŒ Ø¶Ø±ÙˆØ±Øª Ù¾Ø± Ù…Ø¨Ù†ÛŒ Ø§Ø³Ú©ÛŒÙ…ÛŒÚº Ø§Ù„Ú¯ Ø¬Ø§Ù…Ø¹Û Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ú©Û’ Ø°Ø±ÛŒØ¹Û’ Ø¬Ø§Ø±ÛŒ ÛÙˆØªÛŒ ÛÛŒÚºÛ” Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø³Û’ Ù¾ÛÙ„Û’ ØªØ§Ø²Û ØªØ±ÛŒÙ† Ø§Ø¹Ù„Ø§Ù† Ø¯ÛŒÚ©Ú¾ÛŒÚºÛ”",
  "Admission schedule": "Ø¯Ø§Ø®Ù„Û Ø´ÛŒÚˆÙˆÙ„",
  "Find a program": "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚº",
  "Contact admissions": "Ø¯Ø§Ø®Ù„Û Ø¯ÙØªØ± Ø³Û’ Ø±Ø§Ø¨Ø·Û",
  "Frequently asked questions": "Ø§Ú©Ø«Ø± Ù¾ÙˆÚ†Ú¾Û’ Ú¯Ø¦Û’ Ø³ÙˆØ§Ù„Ø§Øª",
  "Admissions FAQ": "Ø¯Ø§Ø®Ù„Û Ø³ÙˆØ§Ù„Ø§Øª",
  "How can I apply for admission?": "Ù…ÛŒÚº Ø¯Ø§Ø®Ù„Û’ Ú©Û’ Ù„ÛŒÛ’ Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ú©ÛŒØ³Û’ Ø¯Û’ Ø³Ú©ØªØ§ ÛÙˆÚºØŸ",
  "Choose your study level and program, review the official notice, prepare the required documents, and submit the application through the current University of Swat application procedure.":
    "Ø§Ù¾Ù†ÛŒ Ø³Ø·Ø­Ù ØªØ¹Ù„ÛŒÙ… Ø§ÙˆØ± Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ù…Ù†ØªØ®Ø¨ Ú©Ø±ÛŒÚºØŒ Ø³Ø±Ú©Ø§Ø±ÛŒ Ø§Ø¹Ù„Ø§Ù† Ú©Ø§ Ø¬Ø§Ø¦Ø²Û Ù„ÛŒÚºØŒ Ù…Ø·Ù„ÙˆØ¨Û Ø¯Ø³ØªØ§ÙˆÛŒØ²Ø§Øª ØªÛŒØ§Ø± Ú©Ø±ÛŒÚº Ø§ÙˆØ± Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ù…ÙˆØ¬ÙˆØ¯Û Ø·Ø±ÛŒÙ‚Û Ú©Ø§Ø± Ú©Û’ Ù…Ø·Ø§Ø¨Ù‚ Ø¯Ø±Ø®ÙˆØ§Ø³Øª Ø¬Ù…Ø¹ Ú©Ø±ÙˆØ§Ø¦ÛŒÚºÛ”",
  "Is an entry test required for BS admissions?": "Ú©ÛŒØ§ Ø¨ÛŒ Ø§ÛŒØ³ Ø¯Ø§Ø®Ù„Û’ Ú©Û’ Ù„ÛŒÛ’ Ø¯Ø§Ø®Ù„Û Ù¹ÛŒØ³Ù¹ Ø¶Ø±ÙˆØ±ÛŒ ÛÛ’ØŸ",
  "Undergraduate applicants should follow the requirements in the current BS admission notice. Do not assume that postgraduate test requirements apply to undergraduate programmes.":
    "Ø§Ù†ÚˆØ±Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ø§Ù…ÛŒØ¯ÙˆØ§Ø± Ù…ÙˆØ¬ÙˆØ¯Û Ø¨ÛŒ Ø§ÛŒØ³ Ø¯Ø§Ø®Ù„Û Ø§Ø¹Ù„Ø§Ù† Ú©ÛŒ Ø´Ø±Ø§Ø¦Ø· Ù¾Ø± Ø¹Ù…Ù„ Ú©Ø±ÛŒÚºÛ” ÛŒÛ ÙØ±Ø¶ Ù†Û Ú©Ø±ÛŒÚº Ú©Û Ù¾ÙˆØ³Ù¹ Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ù¹ÛŒØ³Ù¹ Ú©ÛŒ Ø´Ø±Ø§Ø¦Ø· Ø§Ù†ÚˆØ±Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…ÙˆÚº Ù¾Ø± Ù„Ø§Ú¯Ùˆ ÛÙˆØªÛŒ ÛÛŒÚºÛ”",
  "Is an entry test required for MS/MPhil admissions?": "Ú©ÛŒØ§ Ø§ÛŒÙ… Ø§ÛŒØ³/Ø§ÛŒÙ… ÙÙ„ Ø¯Ø§Ø®Ù„Û’ Ú©Û’ Ù„ÛŒÛ’ Ø¯Ø§Ø®Ù„Û Ù¹ÛŒØ³Ù¹ Ø¶Ø±ÙˆØ±ÛŒ ÛÛ’ØŸ",
  "Test requirements depend on the current programme admission notice. A current test-subject list and exemption policy were not verified in the official material reviewed.":
    "Ù¹ÛŒØ³Ù¹ Ú©ÛŒ Ø´Ø±Ø§Ø¦Ø· Ù…ÙˆØ¬ÙˆØ¯Û Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù… Ø¯Ø§Ø®Ù„Û Ø§Ø¹Ù„Ø§Ù† Ù¾Ø± Ù…Ù†Ø­ØµØ± ÛÛŒÚºÛ” Ø¬Ø§Ø¦Ø²Û Ù„ÛŒÛ’ Ú¯Ø¦Û’ Ø³Ø±Ú©Ø§Ø±ÛŒ Ù…ÙˆØ§Ø¯ Ù…ÛŒÚº Ù…ÙˆØ¬ÙˆØ¯Û Ù¹ÛŒØ³Ù¹ Ù…Ø¶Ø§Ù…ÛŒÙ† Ú©ÛŒ ÙÛØ±Ø³Øª Ø§ÙˆØ± Ø§Ø³ØªØ«Ù†Ø§ Ù¾Ø§Ù„ÛŒØ³ÛŒ Ú©ÛŒ ØªØµØ¯ÛŒÙ‚ Ù†ÛÛŒÚº ÛÙˆØ¦ÛŒÛ”",
  "Is an entry test required for PhD admissions?": "Ú©ÛŒØ§ Ù¾ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ø¯Ø§Ø®Ù„Û’ Ú©Û’ Ù„ÛŒÛ’ Ø¯Ø§Ø®Ù„Û Ù¹ÛŒØ³Ù¹ Ø¶Ø±ÙˆØ±ÛŒ ÛÛ’ØŸ",
  "Test and research evaluation requirements depend on the current PhD admission notice. A current test-subject list and exemption policy were not verified in the official material reviewed.":
    "Ù¹ÛŒØ³Ù¹ Ø§ÙˆØ± ØªØ­Ù‚ÛŒÙ‚ÛŒ Ø¬Ø§Ù†Ú† Ú©ÛŒ Ø´Ø±Ø§Ø¦Ø· Ù…ÙˆØ¬ÙˆØ¯Û Ù¾ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ø¯Ø§Ø®Ù„Û Ø§Ø¹Ù„Ø§Ù† Ù¾Ø± Ù…Ù†Ø­ØµØ± ÛÛŒÚºÛ” Ø¬Ø§Ø¦Ø²Û’ Ú©Û’ Ù…Ø·Ø§Ø¨Ù‚ Ø³Ø±Ú©Ø§Ø±ÛŒ Ù…ÙˆØ§Ø¯ Ù…ÛŒÚº Ù…ÙˆØ¬ÙˆØ¯Û Ù¹ÛŒØ³Ù¹ Ù…Ø¶Ø§Ù…ÛŒÙ† Ú©ÛŒ ÙÛØ±Ø³Øª Ø§ÙˆØ± Ø§Ø³ØªØ«Ù†Ø§ Ù¾Ø§Ù„ÛŒØ³ÛŒ Ú©ÛŒ ØªØµØ¯ÛŒÙ‚ Ù†ÛÛŒÚº ÛÙˆØ¦ÛŒÛ”",
  "How can I check the merit list?": "Ù…ÛŒÚº Ù…ÛŒØ±Ù¹ Ù„Ø³Ù¹ Ú©ÛŒØ³Û’ Ø¯ÛŒÚ©Ú¾ Ø³Ú©ØªØ§ ÛÙˆÚºØŸ",
  "Merit lists are published through official University of Swat announcements. Check the university notice and admission portal for the latest intake.":
    "Ù…ÛŒØ±Ù¹ Ù„Ø³Ù¹ÛŒÚº Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø³Ø±Ú©Ø§Ø±ÛŒ Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ú©Û’ Ø°Ø±ÛŒØ¹Û’ Ø´Ø§Ø¦Ø¹ ÛÙˆØªÛŒ ÛÛŒÚºÛ” ØªØ§Ø²Û ØªØ±ÛŒÙ† Ø¨ÛŒÚ† Ú©Û’ Ù„ÛŒÛ’ Ø¬Ø§Ù…Ø¹Û Ú©Ø§ Ø§Ø¹Ù„Ø§Ù† Ø§ÙˆØ± Ø¯Ø§Ø®Ù„Û Ù¾ÙˆØ±Ù¹Ù„ Ø¯ÛŒÚ©Ú¾ÛŒÚºÛ”",
  "Are scholarships available?": "Ú©ÛŒØ§ ÙˆØ¸Ø§Ø¦Ù Ø¯Ø³ØªÛŒØ§Ø¨ ÛÛŒÚºØŸ",
  "Merit-based scholarships and need-based financial assistance may be available according to current university and government policy.":
    "Ù…ÙˆØ¬ÙˆØ¯Û Ø¬Ø§Ù…Ø¹Û Ø§ÙˆØ± Ø­Ú©ÙˆÙ…ØªÛŒ Ù¾Ø§Ù„ÛŒØ³ÛŒ Ú©Û’ Ù…Ø·Ø§Ø¨Ù‚ Ù…ÛŒØ±Ù¹ Ù¾Ø± Ù…Ø¨Ù†ÛŒ ÙˆØ¸Ø§Ø¦Ù Ø§ÙˆØ± Ø¶Ø±ÙˆØ±Øª Ù¾Ø± Ù…Ø¨Ù†ÛŒ Ù…Ø§Ù„ÛŒ Ù…Ø¹Ø§ÙˆÙ†Øª Ø¯Ø³ØªÛŒØ§Ø¨ ÛÙˆ Ø³Ú©ØªÛŒ ÛÛ’Û”",
  "BS Fall 2026 - Phase II (limited seats)": "Ø¨ÛŒ Ø§ÛŒØ³ ÙØ§Ù„ 2026 - ÙÛŒØ² Ø¯ÙˆÙ… (Ù…Ø­Ø¯ÙˆØ¯ Ù†Ø´Ø³ØªÛŒÚº)",
  "The notice lists October 30, 2026 as the last date for new applications and option changes. The deadline has passed.":
    "Ø§Ø¹Ù„Ø§Ù† Ù…ÛŒÚº 30 Ø§Ú©ØªÙˆØ¨Ø± 2026 Ú©Ùˆ Ù†Ø¦ÛŒ Ø¯Ø±Ø®ÙˆØ§Ø³ØªÙˆÚº Ø§ÙˆØ± Ø¢Ù¾Ø´Ù† ØªØ¨Ø¯ÛŒÙ„ÛŒ Ú©ÛŒ Ø¢Ø®Ø±ÛŒ ØªØ§Ø±ÛŒØ® Ø¨ØªØ§ÛŒØ§ Ú¯ÛŒØ§ ÛÛ’Û” Ù…ÛÙ„Øª Ú¯Ø²Ø± Ú†Ú©ÛŒ ÛÛ’Û”",
  "Deadline passed": "Ù…ÛÙ„Øª Ú¯Ø²Ø± Ú¯Ø¦ÛŒ",
  "BS Fall 2026 - Self-Finance": "Ø¨ÛŒ Ø§ÛŒØ³ ÙØ§Ù„ 2026 - Ø³ÛŒÙ„Ù ÙÙ†Ø§Ù†Ø³",
  "The University published a separate self-finance notice and merit-list link for the Fall 2026 intake.":
    "Ø¬Ø§Ù…Ø¹Û Ù†Û’ ÙØ§Ù„ 2026 Ø¨ÛŒÚ† Ú©Û’ Ù„ÛŒÛ’ Ø§Ù„Ú¯ Ø³ÛŒÙ„Ù ÙÙ†Ø§Ù†Ø³ Ø§Ø¹Ù„Ø§Ù† Ø§ÙˆØ± Ù…ÛŒØ±Ù¹ Ù„Ø³Ù¹ Ú©Ø§ Ù„Ù†Ú© Ø¬Ø§Ø±ÛŒ Ú©ÛŒØ§Û”",
  "Past intake": "Ú¯Ø²Ø´ØªÛ Ø¨ÛŒÚ†",
  "MS/MPhil/PhD Spring 2026": "Ø§ÛŒÙ… Ø§ÛŒØ³/Ø§ÛŒÙ… ÙÙ„/Ù¾ÛŒ Ø§ÛŒÚ† ÚˆÛŒ Ø§Ø³Ù¾Ø±Ù†Ú¯ 2026",
  "The latest postgraduate notice located contains Spring 2026 merit-list and fee-submission updates.":
    "ØªØ§Ø²Û ØªØ±ÛŒÙ† Ù¾ÙˆØ³Ù¹ Ú¯Ø±ÛŒØ¬ÙˆÛŒÙ¹ Ø§Ø¹Ù„Ø§Ù† Ù…ÛŒÚº Ø§Ø³Ù¾Ø±Ù†Ú¯ 2026 Ú©ÛŒ Ù…ÛŒØ±Ù¹ Ù„Ø³Ù¹ Ø§ÙˆØ± ÙÛŒØ³ Ø¬Ù…Ø¹ Ú©Ø±Ø§Ù†Û’ Ú©ÛŒ ØªØ§Ø²Û Ú©Ø§Ø±ÛŒ Ø´Ø§Ù…Ù„ ÛÛ’Û”",

  // Guide map
  "Campus View": "Ú©ÛŒÙ…Ù¾Ø³ Ú©Ø§ Ù…Ù†Ø¸Ø±",
  "Campus navigation": "Ú©ÛŒÙ…Ù¾Ø³ Ú©ÛŒ Ø±ÛÙ†Ù…Ø§Ø¦ÛŒ",
  "University Guide Map": "Ø¬Ø§Ù…Ø¹Û Ø±ÛÙ†Ù…Ø§Ø¦ÛŒ Ù†Ù‚Ø´Û",
  "Find your campus, admissions office, department, faculty expert or student service quickly and easily.":
    "Ø§Ù¾Ù†Ø§ Ú©ÛŒÙ…Ù¾Ø³ØŒ Ø¯Ø§Ø®Ù„Û Ø¯ÙØªØ±ØŒ Ø´Ø¹Ø¨ÛØŒ Ù…Ø§ÛØ±Ù ØªØ¹Ù„ÛŒÙ… ÛŒØ§ Ø·Ù„Ø¨Û Ø³Ø±ÙˆØ³ Ø¢Ø³Ø§Ù†ÛŒ Ø³Û’ Ø§ÙˆØ± ØªÛŒØ²ÛŒ Ø³Û’ ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚºÛ”",
  "Open University Guide Map": "Ø¬Ø§Ù…Ø¹Û Ø±ÛÙ†Ù…Ø§Ø¦ÛŒ Ù†Ù‚Ø´Û Ú©Ú¾ÙˆÙ„ÛŒÚº",
  "Campus drone view for University Guide Map":
    "Ø¬Ø§Ù…Ø¹Û Ø±ÛÙ†Ù…Ø§Ø¦ÛŒ Ù†Ù‚Ø´Û’ Ú©Û’ Ù„ÛŒÛ’ Ú©ÛŒÙ…Ù¾Ø³ Ú©Ø§ ÚˆØ±ÙˆÙ† Ù…Ù†Ø¸Ø±",

  // Mega menu headings and links
  "Affiliated Colleges": "Ù…Ù†Ø³Ù„Ú© Ú©Ø§Ù„Ø¬Ø²",
  "Public Sector Affiliated Colleges": "Ø³Ø±Ú©Ø§Ø±ÛŒ Ø´Ø¹Ø¨Û’ Ú©Û’ Ù…Ù†Ø³Ù„Ú© Ú©Ø§Ù„Ø¬Ø²",
  "Private Sector Affiliated Colleges": "Ù†Ø¬ÛŒ Ø´Ø¹Ø¨Û’ Ú©Û’ Ù…Ù†Ø³Ù„Ú© Ú©Ø§Ù„Ø¬Ø²",
  Campuses: "Ú©ÛŒÙ…Ù¾Ø³",
  "Contact List": "Ø±Ø§Ø¨Ø·Û ÙÛØ±Ø³Øª",
  History: "ØªØ§Ø±ÛŒØ®",
  Leadership: "Ù‚ÛŒØ§Ø¯Øª",
  Contact: "Ø±Ø§Ø¨Ø·Û",
  "Main Campus Charbagh": "Ù…Ø±Ú©Ø²ÛŒ Ú©ÛŒÙ…Ù¾Ø³ Ú†Ø§Ø±Ø¨Ø§Øº",
  "About University of Swat": "Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª Ú©Û’ Ø¨Ø§Ø±Û’ Ù…ÛŒÚº",
  "Established in 2010, the University of Swat provides quality and relevant education to the people of Swat Valley and beyond.":
    "2010 Ù…ÛŒÚº Ù‚Ø§Ø¦Ù… ÛÙˆÙ†Û’ ÙˆØ§Ù„ÛŒ Ø¬Ø§Ù…Ø¹Û Ø³ÙˆØ§Øª ÙˆØ§Ø¯ÛŒ Ø³ÙˆØ§Øª Ø§ÙˆØ± Ø§Ø³ Ø³Û’ Ø¨Ø§ÛØ± Ú©Û’ Ù„ÙˆÚ¯ÙˆÚº Ú©Ùˆ Ù…Ø¹ÛŒØ§Ø±ÛŒ Ø§ÙˆØ± Ù…ØªØ¹Ù„Ù‚Û ØªØ¹Ù„ÛŒÙ… ÙØ±Ø§ÛÙ… Ú©Ø±ØªÛŒ ÛÛ’Û”",
  "English & Foreign Languages": "Ø§Ù†Ú¯Ø±ÛŒØ²ÛŒ Ø§ÙˆØ± ØºÛŒØ± Ù…Ù„Ú©ÛŒ Ø²Ø¨Ø§Ù†ÛŒÚº",
  "Islamic & Arabic Studies": "Ø§Ø³Ù„Ø§Ù…ÛŒ Ø§ÙˆØ± Ø¹Ø±Ø¨ÛŒ Ø¹Ù„ÙˆÙ…",
  "Pashto & Local Languages": "Ù¾Ø´ØªÙˆ Ø§ÙˆØ± Ù…Ù‚Ø§Ù…ÛŒ Ø²Ø¨Ø§Ù†ÛŒÚº",
  "Law & Shariah": "Ù‚Ø§Ù†ÙˆÙ† Ø§ÙˆØ± Ø´Ø±ÛŒØ¹Øª",
  "Computer & Software Technology": "Ú©Ù…Ù¾ÛŒÙˆÙ¹Ø± Ø§ÙˆØ± Ø³Ø§ÙÙ¹ ÙˆÛŒØ¦Ø± Ù¹ÛŒÚ©Ù†Ø§Ù„ÙˆØ¬ÛŒ",
  "Mathematics & Statistics": "Ø±ÛŒØ§Ø¶ÛŒ Ø§ÙˆØ± Ø´Ù…Ø§Ø±ÛŒØ§Øª",
  Geology: "Ø§Ø±Ø¶ÛŒØ§Øª",
  "Economics & Development Studies": "Ù…Ø¹Ø§Ø´ÛŒØ§Øª Ø§ÙˆØ± ØªØ±Ù‚ÛŒØ§ØªÛŒ Ø¹Ù„ÙˆÙ…",
  Archaeology: "Ø¢Ø«Ø§Ø±Ù Ù‚Ø¯ÛŒÙ…Û",
  "Tourism & Hospitality": "Ø³ÛŒØ§Ø­Øª Ø§ÙˆØ± Ù…ÛÙ…Ø§Ù† Ù†ÙˆØ§Ø²ÛŒ",
  "Management & Commerce": "Ø§Ù†ØªØ¸Ø§Ù… Ø§ÙˆØ± ØªØ¬Ø§Ø±Øª",
  "Pakistan Studies": "Ù…Ø·Ø§Ù„Ø¹Û Ù¾Ø§Ú©Ø³ØªØ§Ù†",
  "Media & Communication Studies": "Ù…ÛŒÚˆÛŒØ§ Ø§ÙˆØ± Ù…ÙˆØ§ØµÙ„Ø§ØªÛŒ Ø¹Ù„ÙˆÙ…",
  "Social & Gender Studies": "Ø³Ù…Ø§Ø¬ÛŒ Ø§ÙˆØ± ØµÙ†ÙÛŒ Ø¹Ù„ÙˆÙ…",
  "Psychological Studies": "Ù†ÙØ³ÛŒØ§ØªÛŒ Ø¹Ù„ÙˆÙ…",
  "Education & Staff Training": "ØªØ¹Ù„ÛŒÙ… Ø§ÙˆØ± Ø¹Ù…Ù„Û ØªØ±Ø¨ÛŒØª",
  "Environmental Sciences": "Ù…Ø§Ø­ÙˆÙ„ÛŒØ§ØªÛŒ Ø¹Ù„ÙˆÙ…",
  Chemistry: "Ú©ÛŒÙ…ÛŒØ§",
  Zoology: "Ø­ÛŒÙˆØ§Ù†ÛŒØ§Øª",
  "Agricultural Sciences & Forestry": "Ø²Ø±Ø¹ÛŒ Ø¹Ù„ÙˆÙ… Ø§ÙˆØ± Ø¬Ù†Ú¯Ù„Ø§Øª",
  Botany: "Ù†Ø¨Ø§ØªØ§Øª",
  "Biotechnology Genetics Forensic & Microbiology": "Ø¨Ø§ÛŒÙˆÙ¹ÛŒÚ©Ù†Ø§Ù„ÙˆØ¬ÛŒØŒ Ø¬ÛŒÙ†ÛŒØ§ØªØŒ ÙØ§Ø±Ù†Ø²Ú© Ø§ÙˆØ± Ù…Ø§Ø¦ÛŒÚ©Ø±ÙˆØ¨ÛŒØ§Ù„ÙˆØ¬ÛŒ",
  "Other Faculties": "Ø¯ÛŒÚ¯Ø± ÙÛŒÚ©Ù„Ù¹ÛŒØ²",
  "Faculty of Allied Health Sciences": "ÙÛŒÚ©Ù„Ù¹ÛŒ Ø¢Ù Ø§Ù„Ø§Ø¦ÛŒÚˆ ÛÛŒÙ„ØªÚ¾ Ø³Ø§Ø¦Ù†Ø³Ø²",
  "Hunerkada (Centre of Excellence for Art & Culture)": "ÛÙ†Ø±Ú©Ø¯Û (Ù…Ø±Ú©Ø²Ù Ø¨ÛØªØ±ÛŒÙ† Ø¨Ø±Ø§Ø¦Û’ ÙÙ† Ùˆ Ø«Ù‚Ø§ÙØª)",
  Resources: "ÙˆØ³Ø§Ø¦Ù„",
  "Academic Calendar": "ØªØ¹Ù„ÛŒÙ…ÛŒ Ú©ÛŒÙ„Ù†ÚˆØ±",
  Downloads: "ÚˆØ§Ø¤Ù† Ù„ÙˆÚˆØ²",
  "Rules/Policies": "Ù‚ÙˆØ§Ø¹Ø¯/Ù¾Ø§Ù„ÛŒØ³ÛŒØ§Úº",
  Exam: "Ø§Ù…ØªØ­Ø§Ù†",
  "Central Library": "Ù…Ø±Ú©Ø²ÛŒ Ú©ØªØ¨ Ø®Ø§Ù†Û",
  "Find an Expert": "Ù…Ø§ÛØ± ØªÙ„Ø§Ø´ Ú©Ø±ÛŒÚº",
  Laboratories: "Ù„ÛŒØ¨Ø§Ø±Ù¹Ø±ÛŒØ²",
  "Decision Desk": "ÚˆÛŒØ³ÛŒÚ˜Ù† ÚˆÛŒØ³Ú©",
  "Research Administration": "ØªØ­Ù‚ÛŒÙ‚ÛŒ Ø§Ù†ØªØ¸Ø§Ù…ÛŒÛ",
  "HEC Projects": "Ø§ÛŒÚ† Ø§ÛŒ Ø³ÛŒ Ú©Û’ Ù…Ù†ØµÙˆØ¨Û’",
  "Advancing knowledge through research centers, journals, and funded projects.":
    "ØªØ­Ù‚ÛŒÙ‚ÛŒ Ù…Ø±Ø§Ú©Ø²ØŒ Ø¬Ø±Ø§Ø¦Ø¯ Ø§ÙˆØ± ÙÙ†Úˆ Ø´Ø¯Û Ù…Ù†ØµÙˆØ¨ÙˆÚº Ú©Û’ Ø°Ø±ÛŒØ¹Û’ Ø¹Ù„Ù… Ú©Ùˆ Ø¢Ú¯Û’ Ø¨Ú‘Ú¾Ø§Ù†Ø§Û”",
  Offices: "Ø¯ÙØ§ØªØ±",
  "VC Secretariat": "ÙˆØ§Ø¦Ø³ Ú†Ø§Ù†Ø³Ù„Ø± Ø³ÛŒÚ©Ø±Ù¹Ø±ÛŒÙ¹",
  "Pro-VC": "Ù¾Ø±Ùˆ ÙˆØ§Ø¦Ø³ Ú†Ø§Ù†Ø³Ù„Ø±",
  Registrar: "Ø±Ø¬Ø³Ù¹Ø±Ø§Ø±",
  Treasurer: "Ø®Ø²Ø§Ù†Ú†ÛŒ",
  "Controller of Examination": "Ú©Ù†Ù¹Ø±ÙˆÙ„Ø± Ø§Ù…ØªØ­Ø§Ù†Ø§Øª",
  "Public Relations": "ØªØ¹Ù„Ù‚Ø§ØªÙ Ø¹Ø§Ù…Û",
  Provost: "Ù¾Ø±ÙˆÙˆØ³Ù¹",
  "University Advancement & Financial Aid": "Ø¬Ø§Ù…Ø¹Û ØªØ±Ù‚ÛŒ Ø§ÙˆØ± Ù…Ø§Ù„ÛŒ Ù…Ø¹Ø§ÙˆÙ†Øª",
  Directorates: "ÚˆØ§Ø¦Ø±ÛŒÚ©Ù¹ÙˆØ±ÛŒÙ¹Ø³",
  IT: "Ø¢Ø¦ÛŒ Ù¹ÛŒ",
  Sports: "Ú©Ú¾ÛŒÙ„",
  "Planning & Development": "Ù…Ù†ØµÙˆØ¨Û Ø¨Ù†Ø¯ÛŒ Ø§ÙˆØ± ØªØ±Ù‚ÛŒ",
  Works: "ØªØ¹Ù…ÛŒØ±Ø§Øª",
  "Research & Technological Development": "ØªØ­Ù‚ÛŒÙ‚ Ø§ÙˆØ± ØªÚ©Ù†ÛŒÚ©ÛŒ ØªØ±Ù‚ÛŒ",
  "Units & Boards": "ÛŒÙˆÙ†Ù¹Ø³ Ø§ÙˆØ± Ø¨ÙˆØ±ÚˆØ²",
  "Alumni Association (UOSAA)": "Ø³Ø§Ø¨Ù‚ Ø·Ù„Ø¨Û Ø§Ù†Ø¬Ù…Ù† (UOSAA)",
  "Media Cell": "Ù…ÛŒÚˆÛŒØ§ Ø³ÛŒÙ„",
  "Proctorial Board": "Ù¾Ø±ÙˆÚ©Ù¹ÙˆØ±ÛŒÙ„ Ø¨ÙˆØ±Úˆ",
  YDC: "ÙˆØ§Ø¦ÛŒ ÚˆÛŒ Ø³ÛŒ",
  "University Administration": "Ø¬Ø§Ù…Ø¹Û Ú©ÛŒ Ø§Ù†ØªØ¸Ø§Ù…ÛŒÛ",
  "Explore offices, directorates, and support services.":
    "Ø¯ÙØ§ØªØ±ØŒ ÚˆØ§Ø¦Ø±ÛŒÚ©Ù¹ÙˆØ±ÛŒÙ¹Ø³ Ø§ÙˆØ± Ù…Ø¹Ø§ÙˆÙ† Ø®Ø¯Ù…Ø§Øª Ø¯ÛŒÚ©Ú¾ÛŒÚºÛ”",
  "Online Services": "Ø¢Ù† Ù„Ø§Ø¦Ù† Ø®Ø¯Ù…Ø§Øª",
  "Campus Management System": "Ú©ÛŒÙ…Ù¾Ø³ Ù…ÛŒÙ†Ø¬Ù…Ù†Ù¹ Ø³Ø³Ù¹Ù…",
  "e-Office": "Ø§ÛŒ Ø¢ÙØ³",
  "Office 365": "Ø¢ÙØ³ 365",
  "Current Students": "Ù…ÙˆØ¬ÙˆØ¯Û Ø·Ù„Ø¨Û",
  "Admission Process": "Ø¯Ø§Ø®Ù„Û Ø¹Ù…Ù„",
  "Eligibility Criteria": "Ø§ÛÙ„ÛŒØª Ú©Û’ Ù…Ø¹ÛŒØ§Ø±Ø§Øª",
  "Fee Structure": "ÙÛŒØ³ Ú©Ø§ ÚˆÚ¾Ø§Ù†Ú†Û",
  "Professional Development": "Ù¾ÛŒØ´Û ÙˆØ±Ø§Ù†Û ØªØ±Ù‚ÛŒ",
  "Media Gallery": "Ù…ÛŒÚˆÛŒØ§ Ú¯ÛŒÙ„Ø±ÛŒ",
  "Students Loan Schemes": "Ø·Ù„Ø¨Û Ù‚Ø±Ø¶Û Ø§Ø³Ú©ÛŒÙ…ÛŒÚº",
  "Digital Learning & Skills Enrichment Initiative":
    "ÚˆÛŒØ¬ÛŒÙ¹Ù„ Ù„Ø±Ù†Ù†Ú¯ Ø§ÙˆØ± Ù…ÛØ§Ø±Øª Ø§ÙØ²Ø§Ø¦ÛŒ Ø§Ù‚Ø¯Ø§Ù…",
  "Pakistan Qualification Register": "Ù¾Ø§Ú©Ø³ØªØ§Ù† Ù‚Ø§Ø¨Ù„ÛŒØª Ø±Ø¬Ø³Ù¹Ø±",
  "M-Varsities": "Ù…ÙˆØ¨Ø§Ø¦Ù„ ÛŒÙˆÙ†ÛŒÙˆØ±Ø³Ù¹ÛŒØ§Úº",
  "Campus TV": "Ú©ÛŒÙ…Ù¾Ø³ Ù¹ÛŒ ÙˆÛŒ",
  "Campus services, online portals, and student resources.":
    "Ú©ÛŒÙ…Ù¾Ø³ Ú©ÛŒ Ø®Ø¯Ù…Ø§ØªØŒ Ø¢Ù† Ù„Ø§Ø¦Ù† Ù¾ÙˆØ±Ù¹Ù„Ø² Ø§ÙˆØ± Ø·Ù„Ø¨Û Ú©Û’ ÙˆØ³Ø§Ø¦Ù„Û”",
  "49 academic programs across 22 teaching departments and 2 sub-campuses.":
    "22 ØªØ¹Ù„ÛŒÙ…ÛŒ Ø´Ø¹Ø¨Û Ø¬Ø§Øª Ø§ÙˆØ± 2 Ø°ÛŒÙ„ÛŒ Ú©ÛŒÙ…Ù¾Ø³Ø² Ù…ÛŒÚº 49 ØªØ¹Ù„ÛŒÙ…ÛŒ Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…Û”",
  Page: "ØµÙØ­Û",
  Department: "Ø´Ø¹Ø¨Û",
  Program: "Ù¾Ø±ÙˆÚ¯Ø±Ø§Ù…",
  News: "Ø®Ø¨Ø±ÛŒÚº",
  Event: "ØªÙ‚Ø±ÛŒØ¨",
};

export function t(language: Language, english: string): string {
  if (language !== "ur") return english;
  return URDU_DICTIONARY[english] ?? english;
}
