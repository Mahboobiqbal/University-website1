import type { Language } from "@/components/providers/language-provider";

const MONTHS: Record<string, string> = {
  January: "جنوری",
  February: "فروری",
  March: "مارچ",
  April: "اپریل",
  May: "مئی",
  June: "جون",
  July: "جولائی",
  August: "اگست",
  September: "ستمبر",
  October: "اکتوبر",
  November: "نومبر",
  December: "دسمبر",
  Jan: "جنوری",
  Feb: "فروری",
  Mar: "مارچ",
  Apr: "اپریل",
  Jun: "جون",
  Jul: "جولائی",
  Aug: "اگست",
  Sep: "ستمبر",
  Oct: "اکتوبر",
  Nov: "نومبر",
  Dec: "دسمبر",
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
  "University of Swat": "جامعہ سوات",
  "University of Swat · Est. 2010": "جامعہ سوات · قائم 2010",
  "UNIVERSITY OF SWAT": "جامعہ سوات",
  "University of Swat home": "جامعہ سوات کا صفحہ اول",
  "University of Swat Logo": "جامعہ سوات کا لوگو",
  Home: "صفحہ اول",
  "Apply Now": "ابھی درخواست دیں",
  "Learn More": "مزید جانیں",
  "Read More": "مزید پڑھیں",
  "Read more": "مزید پڑھیں",
  "View More": "مزید دیکھیں",
  "View All Programs": "تمام پروگرام دیکھیں",
  Search: "تلاش",
  "Search keywords": "تلاش کے الفاظ",
  "Submit search": "تلاش کریں",
  "Open search": "تلاش کھولیں",
  "Close search": "تلاش بند کریں",
  "Search suggestions": "تلاش کی تجاویز",
  "Search all University of Swat content, or press Enter to view all results.":
    "جامعہ سوات کا تمام مواد تلاش کریں، یا تمام نتائج دیکھنے کے لیے Enter دبائیں۔",
  "What are you looking for?": "آپ کیا تلاش کر رہے ہیں؟",
  "Select language": "زبان منتخب کریں",
  English: "انگریزی",
  Urdu: "اردو",
  Account: "اکاؤنٹ",
  "Account menu": "اکاؤنٹ مینو",
  "Open navigation menu": "نیویگیشن مینو کھولیں",
  "Close menu": "مینو بند کریں",
  "Toggle high contrast mode": "ہائی کنٹراسٹ موڈ تبدیل کریں",
  "Toggle High Contrast": "ہائی کنٹراسٹ تبدیل کریں",
  "Top of Site": "صفحے کا آغاز",
  "Follow us": "ہمیں فالو کریں",
  "Your Email Address": "آپ کا ای میل پتہ",
  Subscribe: "رکنیت حاصل کریں",
  "Faculty Login": "فیکلٹی لاگ ان",
  "Student Login": "طلبہ لاگ ان",
  "Event options": "تقریب کے اختیارات",
  "Previous events": "پچھلی تقریبات",
  "Next events": "اگلی تقریبات",
  "Events and Insights": "تقریبات اور جھلکیاں",
  "Events And Latest News": "تقریبات اور تازہ ترین خبریں",
  "University of Swat, Main Campus": "جامعہ سوات، مرکزی کیمپس",
  "A major conference bringing scholars and experts together to discuss nature, climate, and human well-being.":
    "ایک اہم کانفرنس جو ماہرین کو فطرت، آب و ہوا اور انسانی فلاح و بہبود پر گفتگو کے لیے اکٹھا کرتی ہے۔",
  "An awareness seminar focused on educating students about the risks of drug abuse and promoting a healthy campus.":
    "طلبہ کو منشیات کے نقصانات سے آگاہ کرنے اور صحت مند کیمپس کو فروغ دینے کے لیے ایک آگاہی سیمینار۔",
  "The university partnered with NCHD to support literacy through a community-focused education initiative.":
    "جامعہ نے کمیونٹی پر مبنی تعلیمی اقدام کے ذریعے خواندگی کو فروغ دینے کے لیے این سی ایچ ڈی کے ساتھ شراکت کی۔",
  "A memorandum of understanding to strengthen academic collaboration and research on Gandhara civilization.":
    "گندھارا تہذیب پر تعلیمی تعاون اور تحقیق کو مضبوط بنانے کے لیے مفاہمت کی یادداشت۔",
  "The university launched its solarization project to promote sustainable energy and campus efficiency.":
    "جامعہ نے پائیدار توانائی اور کیمپس کی کارکردگی کو فروغ دینے کے لیے سولرائزیشن منصوبے کا آغاز کیا۔",
  "Go to slide": "سلائیڈ پر جائیں",
  "Featured story": "نمایاں خبر",
  "University updates": "جامعہ کی تازہ خبریں",
  "View all news": "تمام خبریں دیکھیں",
  "View All News": "تمام خبریں دیکھیں",
  "View Academic Calendar": "تعلیمی کیلنڈر دیکھیں",
  "View All Events": "تمام تقریبات دیکھیں",

  // Navigation
  About: "تعارف",
  "Life at University": "جامعہ میں زندگی",
  Academics: "تعلیم",
  Research: "تحقیق",
  Administration: "انتظامیہ",
  "Student Life": "طلبہ کی زندگی",
  Newsroom: "نیوز روم",
  Announcements: "اعلانات",
  Events: "تقریبات",
  Careers: "ملازمتیں",
  "Contact Us": "رابطہ کریں",
  Programs: "پروگرام",
  "Vice Chancellor": "وائس چانسلر",

  // Hero
  "BUILD YOUR FUTURE": "اپنا مستقبل بنائیں",
  "Founded in 2010, the University of Swat serves the Swat Valley and wider region through teaching, research.":
    "2010 میں قائم ہونے والی جامعہ سوات، تعلیم اور تحقیق کے ذریعے وادی سوات اور گردونواح کی خدمت کرتی ہے۔",
  "Explore Our Story": "ہماری کہانی دیکھیں",
  "Explore Programs": "پروگرام دیکھیں",
  SCROLL: "نیچے جائیں",
  "University of Swat student video": "جامعہ سوات کے طلبہ کی ویڈیو",
  "University of Swat campus and Swat Valley": "جامعہ سوات کا کیمپس اور وادی سوات",

  // About section
  "A public university in Swat": "سوات کی ایک سرکاری جامعہ",
  "About Us": "ہمارے بارے میں",
  "Welcome to University of Swat": "جامعہ سوات میں خوش آمدید",
  "Years of Quality Education": "معیاری تعلیم کے سال",
  "University of Swat campus": "جامعہ سوات کا کیمپس",
  "University of Swat campus life": "جامعہ سوات کی کیمپس لائف",
  "Why University of Swat?": "جامعہ سوات کیوں؟",
  "University of Swat empowers you with quality education, practical skills, and a supportive academic community.":
    "جامعہ سوات آپ کو معیاری تعلیم، عملی مہارتیں اور معاون تعلیمی ماحول فراہم کرتا ہے۔",
  "Growth and Recognition": "ترقی اور اعتراف",
  "From its establishment in 2010, the university has grown into a leading public-sector institution serving Swat and beyond.":
    "2010 میں قیام کے بعد، جامعہ سوات اور اس سے آگے خدمت کرنے والا ایک نمایاں سرکاری ادارہ بن چکا ہے۔",
  "Mission and Vision": "مشن اور وژن",
  "We are committed to quality education, research, and character-building for a better society.":
    "ہم بہتر معاشرے کے لیے معیاری تعلیم، تحقیق اور کردار سازی کے لیے پرعزم ہیں۔",
  "About University": "جامعہ کے بارے میں",
  "Established in 2010, the public-sector University of Swat was created to expand access to higher education in the Swat Valley and across Pakistan. From its first seven disciplines, the university has grown to offer 22 teaching departments and 49 academic programs, with its main campus in Charbagh and two sub-campuses.":
    "2010 میں قائم ہونے والی سرکاری جامعہ سوات کا مقصد وادی سوات اور پورے پاکستان میں اعلیٰ تعلیم تک رسائی کو بڑھانا تھا۔ اپنے ابتدائی سات شعبوں سے شروع ہو کر یہ جامعہ اب 22 تعلیمی شعبہ جات اور 49 تعلیمی پروگرام پیش کرتی ہے، جس کا مرکزی کیمپس چارباغ میں اور دو ذیلی کیمپس ہیں۔",
  "Our home": "ہمارا گھر",
  "Rooted in Swat. Open to the world.": "سوات میں جڑیں، دنیا کے لیے کھلی",
  "The main academic campus and university offices are based in Charbagh, Swat.":
    "جامعہ کا مرکزی تعلیمی کیمپس اور انتظامی دفاتر چارباغ، سوات میں واقع ہیں۔",
  "Explore our campuses": "ہمارے کیمپس دیکھیں",

  // Programs section
  "Discover Our Programs": "ہمارے پروگرام دریافت کریں",
  "Explore undergraduate, MPhil/MS, and doctoral study options offered across the University of Swat's academic departments.":
    "جامعہ سوات کے تعلیمی شعبہ جات میں انڈرگریجویٹ، ایم فل/ایم ایس اور ڈاکٹریٹ کے مواقع دیکھیں۔",
  "Students learning at University of Swat": "جامعہ سوات میں زیرِ تعلیم طلبہ",
  "University of Swat admission information": "جامعہ سوات کی داخلہ معلومات",
  "University of Swat students": "جامعہ سوات کے طلبہ",
  "MS/MPhil": "ایم ایس/ایم فل",
  BS: "بی ایس",
  ASRB: "اے ایس آر بی",
  "Undergraduate Programs": "انڈرگریجویٹ پروگرام",
  "MS/MPhil Programs": "ایم ایس/ایم فل پروگرام",
  "PhD Programs": "پی ایچ ڈی پروگرام",

  // Research section
  "Research and Innovation": "تحقیق اور جدت",
  "Office of Research, Innovation and Commercialization (ORIC)":
    "دفترِ تحقیق، جدت اور تجارتی کاری (ORIC)",
  "Research Journals (SUJRIS)": "تحقیقی جرائد (SUJRIS)",
  "HEC Funded Research Projects": "ایچ ای سی کے تعاون سے تحقیقی منصوبے",
  "Quality Enhancement Cell (QEC)": "معیار بہتری سیل (QEC)",

  // Stats
  "University of Swat at a glance": "جامعہ سوات ایک نظر میں",
  "Teaching Departments": "تعلیمی شعبہ جات",
  "Academic Programs": "تعلیمی پروگرام",
  Students: "طلبہ",
  "Sub-campuses": "ذیلی کیمپس",

  // Events
  "Recent Events": "حالیہ تقریبات",
  "International Conference: One Planet One Health; Nature, Climate & Humanity":
    "بین الاقوامی کانفرنس: ایک سیارہ، ایک صحت؛ فطرت، آب و ہوا اور انسانیت",
  "Seminar on Anti Drug Awareness": "منشیات کے خلاف آگاہی پر سیمینار",
  'University of Swat Joins Hands with NCHD for "Each One Teach One"':
    "جامعہ سوات نے این سی ایچ ڈی کے ساتھ ’ہر ایک، ایک کو پڑھائے‘ کے لیے تعاون کیا",
  'One-Day Seminar on "Robot Trader: Algorithmic Trading for a Smarter Financial Future"':
    "ایک روزہ سیمینار: ’روبوٹ ٹریڈر: زیادہ ہوشیار مالی مستقبل کے لیے الگورتھمک ٹریڈنگ‘",
  "MoU with Sri Lankan NIIBS on Gandhara Civilization":
    "گندھارا تہذیب پر سری لنکا کے این آئی بی ایس کے ساتھ مفاہمت کی یادداشت",
  "University of Swat Solarization Project Launch": "جامعہ سوات کے سولرائزیشن منصوبے کا آغاز",

  // News
  "University of Swat Signs MoU with Helping Hand for Relief and Development (HHRD)":
    "جامعہ سوات نے ہیلپنگ ہینڈ فار ریلیف اینڈ ڈویلپمنٹ (HHRD) کے ساتھ مفاہمت کی یادداشت پر دستخط کیے",
  "The partnership is intended to create student volunteer, internship, leadership, and community-service opportunities.":
    "اس شراکت داری کا مقصد طلبہ کے لیے رضاکارانہ خدمت، انٹرنشپ، قیادت اور کمیونٹی سروس کے مواقع پیدا کرنا ہے۔",
  "Sustained Effort, Courage and Honesty Are Essential for a Bright Future: Dr. Syed Aamer Abdullah":
    "روشن مستقبل کے لیے مسلسل محنت، ہمت اور دیانت ضروری ہے: ڈاکٹر سید عامر عبداللہ",
  "At a student session at the University of Swat, the Higher Education Advisor spoke about persistence, curiosity, resilience, and collaboration.":
    "جامعہ سوات میں طلبہ کے ایک اجلاس میں ہائر ایجوکیشن ایڈوائزر نے مسلسل کوشش، تجسس، ہمت اور باہمی تعاون پر بات کی۔",
  "University of Swat and House of Commons Academy partner on digital civil services preparation":
    "جامعہ سوات اور ہاؤس آف کامنز اکیڈمی ڈیجیٹل سول سروسز کی تیاری میں شراکت دار",
  "The announced agreement will establish a university-based digital preparation program with accessible online coaching and specialist lectures.":
    "اعلان کردہ معاہدے کے تحت جامعہ میں ڈیجیٹل تیاری کا پروگرام قائم ہوگا جس میں آن لائن کوچنگ اور ماہرین کے لیکچرز دستیاب ہوں گے۔",
  "University of Swat holds anti-drug awareness seminar":
    "جامعہ سوات نے منشیات کے خلاف آگاہی سیمینار منعقد کیا",
  "The Office of the Provost and District Youth Affairs, Swat, held an awareness seminar for students at the university's Theatre Hall.":
    "دفترِ پرووسٹ اور ضلعی امورِ نوجوانان سوات نے جامعہ کے تھیٹر ہال میں طلبہ کے لیے آگاہی سیمینار منعقد کیا۔",
  "University of Swat and NCHD launch “Each One Teach One” literacy initiative":
    "جامعہ سوات اور این سی ایچ ڈی نے ’ہر ایک، ایک کو پڑھائے‘ خواندگی مہم کا آغاز کیا",
  "The agreement with the National Commission for Human Development will involve university students in a literacy initiative.":
    "نیشنل کمیشن فار ہیومن ڈیولپمنٹ کے ساتھ معاہدے کے تحت جامعہ کے طلبہ خواندگی مہم میں حصہ لیں گے۔",

  // Life section
  "Life at the University of Swat": "جامعہ سوات میں زندگی",
  "Watch more videos": "مزید ویڈیوز دیکھیں",
  "University of Swat Sports Gala tug-of-war": "جامعہ سوات اسپورٹس گالا کی رسی کشی",
  "University of Swat student and campus video 2": "جامعہ سوات کے طلبہ اور کیمپس کی ویڈیو 2",
  "University of Swat student and campus video 3": "جامعہ سوات کے طلبہ اور کیمپس کی ویڈیو 3",
  "University of Swat student and campus video 4": "جامعہ سوات کے طلبہ اور کیمپس کی ویڈیو 4",

  // Alumni
  Alumni: "سابق طلبہ",
  "Our Alumni": "ہمارے سابق طلبہ",
  "Discover More Alumni": "مزید سابق طلبہ دیکھیں",
  "Previous alumni": "پچھلے سابق طلبہ",
  "Next alumni": "اگلے سابق طلبہ",

  // Color switcher
  "Color Switcher": "کلر سوئچر",
  "Open color switcher": "کلر سوئچر کھولیں",
  "Close color switcher": "کلر سوئچر بند کریں",
  "Select color": "رنگ منتخب کریں",
  "Pause events carousel": "ایونٹس کیروسل روکیں",
  "Play events carousel": "ایونٹس کیروسل چلائیں",
  "Muhammad Anas": "محمد انس",
  "BS Computer Science Graduate": "بی ایس کمپیوٹر سائنس کے فارغ التحصیل",
  "The University of Swat gave me the foundation to think critically, build practical skills, and pursue my goals with confidence.":
    "جامعہ سوات نے مجھے تنقیدی سوچ، عملی مہارتیں اور اعتماد کے ساتھ اپنے مقاصد کے حصول کی بنیاد فراہم کی۔",
  "Ayesha Rahman": "عائشہ رحمان",
  "MPhil Education Graduate": "ایم فل تعلیم کی فارغ التحصیل",
  "My time at the university shaped my academic journey and inspired me to contribute meaningfully to my community through education.":
    "جامعہ میں میرے وقت نے میرے تعلیمی سفر کو تشکیل دیا اور مجھے تعلیم کے ذریعے اپنی برادری کے لیے بامعنی کردار ادا کرنے کی ترغیب دی۔",
  "Sanaullah Khan": "ثناء اللہ خان",
  "BS Economics Graduate": "بی ایس معاشیات کے فارغ التحصیل",
  "The supportive faculty and learning environment at University of Swat prepared me for professional challenges and lifelong growth.":
    "جامعہ سوات کے معاون اساتذہ اور تعلیمی ماحول نے مجھے پیشہ ورانہ چیلنجز اور زندگی بھر کی ترقی کے لیے تیار کیا۔",
  "Hira Bibi": "حرا بی بی",
  "BS Botany Graduate": "بی ایس نباتیات کی فارغ التحصیل",
  "University of Swat helped me discover my potential and gave me the confidence to take on new academic and professional opportunities.":
    "جامعہ سوات نے مجھے اپنی صلاحیت کو پہچاننے اور نئے تعلیمی و پیشہ ورانہ مواقع قبول کرنے کا اعتماد دیا۔",
  "Fazal Karim": "فضل کریم",
  "MPhil Management Sciences Graduate": "ایم فل مینجمنٹ سائنسز کے فارغ التحصیل",
  "The guidance from faculty and the values I learned at University of Swat continue to shape my career and leadership journey.":
    "جامعہ سوات کے اساتذہ کی رہنمائی اور یہاں سیکھی گئی اقدار آج بھی میرے کیریئر اور قیادت کے سفر کو تشکیل دے رہی ہیں۔",

  // Vice Chancellor
  "Vice Chancellor's Message": "وائس چانسلر کا پیغام",
  "Prof. Dr. Husnul Amin": "پروفیسر ڈاکٹر حسن الامین",
  "Vice Chancellor, University of Swat": "وائس چانسلر، جامعہ سوات",
  "It is with immense pride, humility, and a profound sense of responsibility that I assume the office of Vice Chancellor of the University of Swat. I am honored to serve this distinguished institution at a pivotal moment in its journey and look forward to working collectively with our students, faculty, staff, alumni, partners, and stakeholders to shape a future defined by excellence, innovation, and impact.":
    "مجھے انتہائی فخر، عاجزی اور گہرے احساسِ ذمہ داری کے ساتھ جامعہ سوات کے وائس چانسلر کا عہدہ سنبھالنے کا موقع ملا ہے۔ مجھے اس معزز ادارے کی خدمت کرنے پر فخر ہے اور میں طلبہ، اساتذہ، عملہ، سابق طلبہ، شراکت داروں اور متعلقہ افراد کے ساتھ مل کر بہترین معیار، جدت اور مثبت اثرات پر مبنی مستقبل کی تشکیل کے لیے کام کرنے کا منتظر ہوں۔",

  // Announcements / tabs
  "Announcements / Jobs / Tenders": "اعلانات / نوکریاں / ٹینڈرز",
  Jobs: "نوکریاں",
  Tenders: "ٹینڈرز",
  "HEC DLSEI 3.0 – Cohort 4": "ایچ ای سی ڈی ایل ایس ای آئی 3.0 – کوہورٹ 4",
  "ORIC training and research announcements": "اورک کے تربیتی اور تحقیقی اعلانات",
  "Research Assistant in HEC-NRPU Funded Research Project":
    "ایچ ای سی-این آر پی یو کے تعاون سے تحقیقی منصوبے میں ریسرچ اسسٹنٹ",
  "Walk-in interview notices": "واک اِن انٹرویو کے اعلانات",
  "Other University job vacancies": "جامعہ میں دیگر آسامیاں",
  "GPC meeting for tender No. 32992": "ٹینڈر نمبر 32992 کے لیے جی پی سی اجلاس",
  "Procurement of answer books and continuation sheets": "جوابی کاپیوں اور اضافی ورقوں کی خریداری",
  "Procurement notices": "خریداری کے اعلانات",

  // Quick access
  "University services": "جامعہ کی خدمات",
  "Quick Access": "فوری رسائی",
  "Administrative Offices": "انتظامی دفاتر",
  Examinations: "امتحانات",
  "Quality Enhancement Cell": "معیار بہتری سیل",
  ORIC: "اورک",
  "Main Campus": "مرکزی کیمپس",
  "Women Campus": "خواتین کیمپس",

  // Footer badge
  "Recognized by": "تسلیم شدہ از",
  HEC: "ایچ ای سی",
  "Higher Education Commission": "ہائر ایجوکیشن کمیشن",
  "HEC Recognition and Quality Enhancement Cell":
    "ایچ ای سی کی منظوری اور معیار بہتری سیل",
  "Quality assured by": "معیار کی تصدیق از",
  QEC: "کیو ای سی",

  // Footer
  "Subscribe to the official University of Swat newsletter":
    "جامعہ سوات کے سرکاری نیوز لیٹر کی رکنیت حاصل کریں",
  "Faculties & Departments": "فیکلٹیز اور شعبہ جات",
  "Religious, Languages, Humanities & Legal Studies":
    "مذہبی، لسانی، انسانی اور قانونی علوم",
  "Physical, Numerical & Computational Sciences":
    "طبیعی، عددی اور کمپیوٹیشنل علوم",
  "Management, Art & Social Sciences": "انتظام، فنون اور سماجی علوم",
  "Biological & Chemical Sciences": "حیاتیاتی اور کیمیائی علوم",
  "Allied Health Sciences": "الائیڈ ہیلتھ سائنسز",
  Hunerkada: "ہنرکدہ",
  "Research Centres": "تحقیقی مراکز",
  "SUJRIS Journal": "مجلة SUJRIS",
  "Useful Links": "مفید روابط",
  "University History": "جامعہ کی تاریخ",
  "Submit a Complaint": "شکایت درج کریں",
  "Report an Issue": "مسئلہ رپورٹ کریں",
  "Cookies Policy": "کوکیز پالیسی",
  "Privacy Policy": "رازداری کی پالیسی",
  "© 2026 All rights reserved to University of Swat.":
    "© 2026 جامعہ سوات کے تمام حقوق محفوظ ہیں۔",

  // Admissions (home banner)
  Admissions: "داخلے",
  "Your Journey Towards Academic Excellence Starts Here!":
    "تعلیمی بہترین کی طرف آپ کا سفر یہاں سے شروع ہوتا ہے!",
  Undergraduate: "انڈرگریجویٹ",
  Masters: "ماسٹرز",
  PhD: "پی ایچ ڈی",
  "BS Programs": "بی ایس پروگرام",
  "Doctoral Programs": "ڈاکٹریٹ پروگرام",
  "Follow the requirements published for your programme and admission intake.":
    "اپنے پروگرام اور داخلہ بیچ کے لیے جاری کردہ تقاضوں کی پیروی کریں۔",
  "Official University of Swat information": "جامعہ سوات کی سرکاری معلومات",
  "Find the program that fits your goals": "اپنے مقاصد کے مطابق پروگرام تلاش کریں",
  "Explore programs": "پروگرام دیکھیں",
  "Read official notice": "سرکاری اعلان پڑھیں",
  "How to apply": "درخواست کیسے دیں",
  "Admission process": "داخلہ عمل",
  "Check eligibility": "اہلیت چیک کریں",
  "Prepare documents": "دستاویزات تیار کریں",
  "Submit application": "درخواست جمع کروائیں",
  "Complete admission": "داخلہ مکمل کریں",
  "Selection, tests, and interviews are determined by the current official notice for each programme and level. Do not apply postgraduate test rules to undergraduate admissions.":
    "انتخاب، ٹیسٹ اور انٹرویو ہر پروگرام اور سطح کے موجودہ سرکاری اعلان کے مطابق ہوتے ہیں۔ پوسٹ گریجویٹ ٹیسٹ کے قواعد انڈرگریجویٹ داخلوں پر لاگو نہ کریں۔",
  "Program finder": "پروگرام تلاش کنندہ",
  "Find your program": "اپنا پروگرام تلاش کریں",
  "Degree level": "ڈگری کی سطح",
  "All levels": "تمام سطحیں",
  "All departments": "تمام شعبہ جات",
  "Program name": "پروگرام کا نام",
  "Search programs": "پروگرام تلاش کریں",
  "Clear program filters": "پروگرام فلٹرز صاف کریں",
  "About Program": "پروگرام کے بارے میں",
  "BS Admissions": "بی ایس داخلے",
  "Check the current undergraduate admission notice": "موجودہ انڈرگریجویٹ داخلہ اعلان دیکھیں",
  "BS applicants should review the programme availability, eligibility, selection process, required documents, fees, and deadlines in the official intake notice.":
    "بی ایس کے امیدوار سرکاری داخلہ اعلان میں پروگرام کی دستیابی، اہلیت، انتخاب کا عمل، مطلوبہ دستاویزات، فیس اور آخری تاریخ کا جائزہ لیں۔",
  Postgraduate: "پوسٹ گریجویٹ",
  "MS/MPhil & PhD Admissions": "ایم ایس/ایم فل اور پی ایچ ڈی داخلے",
  "Programme-specific test requirements": "پروگرام کے مطابق ٹیسٹ کی شرائط",
  "MS/MPhil and PhD test requirements, subjects, exemptions, and evaluation stages must be confirmed from the relevant current admission notice.":
    "ایم ایس/ایم فل اور پی ایچ ڈی کے ٹیسٹ کی شرائط، مضامین، استثنائیں اور جانچ کے مراحل متعلقہ موجودہ داخلہ اعلان سے تصدیق کریں۔",
  "Document checklist": "دستاویزات کی فہرست",
  "Prepare your documents": "اپنی دستاویزات تیار کریں",
  "CNIC or B-Form": "شناختی کارڈ یا ب فارم",
  "Recent photographs": "حالیہ تصاویر",
  "Matric certificate and transcript": "میٹرک سرٹیفکیٹ اور ٹرانسکرپٹ",
  "Intermediate certificate and transcript": "انٹرمیڈیٹ سرٹیفکیٹ اور ٹرانسکرپٹ",
  CNIC: "شناختی کارڈ",
  "Bachelor's degree and transcript": "بیچلر ڈگری اور ٹرانسکرپٹ",
  "Equivalence certificate, if applicable": "مساوی سند، اگر قابلِ اطلاق ہو",
  "Master's degree and transcript": "ماسٹر ڈگری اور ٹرانسکرپٹ",
  "Research proposal, where required": "تحقیقی تجویز، جہاں ضروری ہو",
  Scholarships: "وظائف",
  "Financial assistance": "مالی معاونت",
  "KPEF Merit-cum-Inaffordability Scheme 2025–26": "کے پی ای ایف میرٹ کم انافورڈیبلٹی اسکیم 2025–26",
  "The University published this scheme in November 2026. Verify the notice for eligibility and application-window status.":
    "جامعہ نے یہ اسکیم نومبر 2026 میں جاری کی۔ اہلیت اور درخواست کی مدت کی تصدیق اعلان سے کریں۔",
  "HEC Need-Based Scholarships": "ایچ ای سی ضرورت پر مبنی وظائف",
  "HEC need-based schemes are announced through separate University notices. Check the latest announcement before applying.":
    "ایچ ای سی کی ضرورت پر مبنی اسکیمیں الگ جامعہ اعلانات کے ذریعے جاری ہوتی ہیں۔ درخواست سے پہلے تازہ ترین اعلان دیکھیں۔",
  "Admission schedule": "داخلہ شیڈول",
  "Find a program": "پروگرام تلاش کریں",
  "Contact admissions": "داخلہ دفتر سے رابطہ",
  "Frequently asked questions": "اکثر پوچھے گئے سوالات",
  "Admissions FAQ": "داخلہ سوالات",
  "How can I apply for admission?": "میں داخلے کے لیے درخواست کیسے دے سکتا ہوں؟",
  "Choose your study level and program, review the official notice, prepare the required documents, and submit the application through the current University of Swat application procedure.":
    "اپنی سطحِ تعلیم اور پروگرام منتخب کریں، سرکاری اعلان کا جائزہ لیں، مطلوبہ دستاویزات تیار کریں اور جامعہ سوات کے موجودہ طریقہ کار کے مطابق درخواست جمع کروائیں۔",
  "Is an entry test required for BS admissions?": "کیا بی ایس داخلے کے لیے داخلہ ٹیسٹ ضروری ہے؟",
  "Undergraduate applicants should follow the requirements in the current BS admission notice. Do not assume that postgraduate test requirements apply to undergraduate programmes.":
    "انڈرگریجویٹ امیدوار موجودہ بی ایس داخلہ اعلان کی شرائط پر عمل کریں۔ یہ فرض نہ کریں کہ پوسٹ گریجویٹ ٹیسٹ کی شرائط انڈرگریجویٹ پروگراموں پر لاگو ہوتی ہیں۔",
  "Is an entry test required for MS/MPhil admissions?": "کیا ایم ایس/ایم فل داخلے کے لیے داخلہ ٹیسٹ ضروری ہے؟",
  "Test requirements depend on the current programme admission notice. A current test-subject list and exemption policy were not verified in the official material reviewed.":
    "ٹیسٹ کی شرائط موجودہ پروگرام داخلہ اعلان پر منحصر ہیں۔ جائزہ لیے گئے سرکاری مواد میں موجودہ ٹیسٹ مضامین کی فہرست اور استثنا پالیسی کی تصدیق نہیں ہوئی۔",
  "Is an entry test required for PhD admissions?": "کیا پی ایچ ڈی داخلے کے لیے داخلہ ٹیسٹ ضروری ہے؟",
  "Test and research evaluation requirements depend on the current PhD admission notice. A current test-subject list and exemption policy were not verified in the official material reviewed.":
    "ٹیسٹ اور تحقیقی جانچ کی شرائط موجودہ پی ایچ ڈی داخلہ اعلان پر منحصر ہیں۔ جائزے کے مطابق سرکاری مواد میں موجودہ ٹیسٹ مضامین کی فہرست اور استثنا پالیسی کی تصدیق نہیں ہوئی۔",
  "How can I check the merit list?": "میں میرٹ لسٹ کیسے دیکھ سکتا ہوں؟",
  "Merit lists are published through official University of Swat announcements. Check the university notice and admission portal for the latest intake.":
    "میرٹ لسٹیں جامعہ سوات کے سرکاری اعلانات کے ذریعے شائع ہوتی ہیں۔ تازہ ترین بیچ کے لیے جامعہ کا اعلان اور داخلہ پورٹل دیکھیں۔",
  "Are scholarships available?": "کیا وظائف دستیاب ہیں؟",
  "Merit-based scholarships and need-based financial assistance may be available according to current university and government policy.":
    "موجودہ جامعہ اور حکومتی پالیسی کے مطابق میرٹ پر مبنی وظائف اور ضرورت پر مبنی مالی معاونت دستیاب ہو سکتی ہے۔",
  "BS Fall 2026 - Phase II (limited seats)": "بی ایس فال 2026 - فیز دوم (محدود نشستیں)",
  "The notice lists October 30, 2026 as the last date for new applications and option changes. The deadline has passed.":
    "اعلان میں 30 اکتوبر 2026 کو نئی درخواستوں اور آپشن تبدیلی کی آخری تاریخ بتایا گیا ہے۔ مہلت گزر چکی ہے۔",
  "Deadline passed": "مہلت گزر گئی",
  "BS Fall 2026 - Self-Finance": "بی ایس فال 2026 - سیلف فنانس",
  "The University published a separate self-finance notice and merit-list link for the Fall 2026 intake.":
    "جامعہ نے فال 2026 بیچ کے لیے الگ سیلف فنانس اعلان اور میرٹ لسٹ کا لنک جاری کیا۔",
  "Past intake": "گزشتہ بیچ",
  "MS/MPhil/PhD Spring 2026": "ایم ایس/ایم فل/پی ایچ ڈی اسپرنگ 2026",
  "The latest postgraduate notice located contains Spring 2026 merit-list and fee-submission updates.":
    "تازہ ترین پوسٹ گریجویٹ اعلان میں اسپرنگ 2026 کی میرٹ لسٹ اور فیس جمع کرانے کی تازہ کاری شامل ہے۔",

  // Guide map
  "Campus View": "کیمپس کا منظر",
  "Campus navigation": "کیمپس کی رہنمائی",
  "University Guide Map": "جامعہ رہنمائی نقشہ",
  "Find your campus, admissions office, department, faculty expert or student service quickly and easily.":
    "اپنا کیمپس، داخلہ دفتر، شعبہ، ماہرِ تعلیم یا طلبہ سروس آسانی سے اور تیزی سے تلاش کریں۔",
  "Open University Guide Map": "جامعہ رہنمائی نقشہ کھولیں",
  "Campus drone view for University Guide Map":
    "جامعہ رہنمائی نقشے کے لیے کیمپس کا ڈرون منظر",

  // Mega menu headings and links
  "Affiliated Colleges": "منسلک کالجز",
  "Public Sector Affiliated Colleges": "سرکاری شعبے کے منسلک کالجز",
  "Private Sector Affiliated Colleges": "نجی شعبے کے منسلک کالجز",
  Campuses: "کیمپس",
  "Contact List": "رابطہ فہرست",
  History: "تاریخ",
  Leadership: "قیادت",
  Contact: "رابطہ",
  "Main Campus Charbagh": "مرکزی کیمپس چارباغ",
  "About University of Swat": "جامعہ سوات کے بارے میں",
  "Established in 2010, the University of Swat provides quality and relevant education to the people of Swat Valley and beyond.":
    "2010 میں قائم ہونے والی جامعہ سوات وادی سوات اور اس سے باہر کے لوگوں کو معیاری اور متعلقہ تعلیم فراہم کرتی ہے۔",
  "English & Foreign Languages": "انگریزی اور غیر ملکی زبانیں",
  "Islamic & Arabic Studies": "اسلامی اور عربی علوم",
  "Pashto & Local Languages": "پشتو اور مقامی زبانیں",
  "Law & Shariah": "قانون اور شریعت",
  "Computer & Software Technology": "کمپیوٹر اور سافٹ ویئر ٹیکنالوجی",
  "Mathematics & Statistics": "ریاضی اور شماریات",
  Geology: "ارضیات",
  "Economics & Development Studies": "معاشیات اور ترقیاتی علوم",
  Archaeology: "آثارِ قدیمہ",
  "Tourism & Hospitality": "سیاحت اور مہمان نوازی",
  "Management & Commerce": "انتظام اور تجارت",
  "Pakistan Studies": "مطالعہ پاکستان",
  "Media & Communication Studies": "میڈیا اور مواصلاتی علوم",
  "Social & Gender Studies": "سماجی اور صنفی علوم",
  "Psychological Studies": "نفسیاتی علوم",
  "Education & Staff Training": "تعلیم اور عملہ تربیت",
  "Environmental Sciences": "ماحولیاتی علوم",
  Chemistry: "کیمیا",
  Zoology: "حیوانیات",
  "Agricultural Sciences & Forestry": "زرعی علوم اور جنگلات",
  Botany: "نباتات",
  "Biotechnology Genetics Forensic & Microbiology": "بایوٹیکنالوجی، جینیات، فارنزک اور مائیکروبیالوجی",
  "Other Faculties": "دیگر فیکلٹیز",
  "Faculty of Allied Health Sciences": "فیکلٹی آف الائیڈ ہیلتھ سائنسز",
  "Hunerkada (Centre of Excellence for Art & Culture)": "ہنرکدہ (مرکزِ بہترین برائے فن و ثقافت)",
  Resources: "وسائل",
  "Academic Calendar": "تعلیمی کیلنڈر",
  Downloads: "ڈاؤن لوڈز",
  "Rules/Policies": "قواعد/پالیسیاں",
  Exam: "امتحان",
  "Central Library": "مرکزی کتب خانہ",
  "Find an Expert": "ماہر تلاش کریں",
  Laboratories: "لیبارٹریز",
  "Decision Desk": "ڈیسیژن ڈیسک",
  "Research Administration": "تحقیقی انتظامیہ",
  "HEC Projects": "ایچ ای سی کے منصوبے",
  "Advancing knowledge through research centers, journals, and funded projects.":
    "تحقیقی مراکز، جرائد اور فنڈ شدہ منصوبوں کے ذریعے علم کو آگے بڑھانا۔",
  Offices: "دفاتر",
  "VC Secretariat": "وائس چانسلر سیکرٹریٹ",
  "Pro-VC": "پرو وائس چانسلر",
  Registrar: "رجسٹرار",
  Treasurer: "خزانچی",
  "Controller of Examination": "کنٹرولر امتحانات",
  "Public Relations": "تعلقاتِ عامہ",
  Provost: "پرووسٹ",
  "University Advancement & Financial Aid": "جامعہ ترقی اور مالی معاونت",
  Directorates: "ڈائریکٹوریٹس",
  IT: "آئی ٹی",
  Sports: "کھیل",
  "Planning & Development": "منصوبہ بندی اور ترقی",
  Works: "تعمیرات",
  "Research & Technological Development": "تحقیق اور تکنیکی ترقی",
  "Units & Boards": "یونٹس اور بورڈز",
  "Alumni Association (UOSAA)": "سابق طلبہ انجمن (UOSAA)",
  "Media Cell": "میڈیا سیل",
  "Proctorial Board": "پروکٹوریل بورڈ",
  YDC: "وائی ڈی سی",
  "University Administration": "جامعہ کی انتظامیہ",
  "Explore offices, directorates, and support services.":
    "دفاتر، ڈائریکٹوریٹس اور معاون خدمات دیکھیں۔",
  "Online Services": "آن لائن خدمات",
  "Campus Management System": "کیمپس مینجمنٹ سسٹم",
  "e-Office": "ای آفس",
  "Office 365": "آفس 365",
  "Current Students": "موجودہ طلبہ",
  "Admission Process": "داخلہ عمل",
  "Eligibility Criteria": "اہلیت کے معیارات",
  "Fee Structure": "فیس کا ڈھانچہ",
  "Professional Development": "پیشہ ورانہ ترقی",
  "Media Gallery": "میڈیا گیلری",
  "Students Loan Schemes": "طلبہ قرضہ اسکیمیں",
  "Digital Learning & Skills Enrichment Initiative":
    "ڈیجیٹل لرننگ اور مہارت افزائی اقدام",
  "Pakistan Qualification Register": "پاکستان قابلیت رجسٹر",
  "M-Varsities": "موبائل یونیورسٹیاں",
  "Campus TV": "کیمپس ٹی وی",
  "Campus services, online portals, and student resources.":
    "کیمپس کی خدمات، آن لائن پورٹلز اور طلبہ کے وسائل۔",
  "49 academic programs across 22 teaching departments and 2 sub-campuses.":
    "22 تعلیمی شعبہ جات اور 2 ذیلی کیمپسز میں 49 تعلیمی پروگرام۔",
  "The Swat experience": "سوات کا تجربہ",
  "Why Choose the University of Swat": "جامعہ سوات کا انتخاب کیوں؟",
  "A public university shaped by the valley it serves, with a clear focus on teaching quality, research, student support and campus life.":
    "ایک سرکاری جامعہ جو اپنی وادی کی خدمت کے لیے تشکیل دیا گیا اور تدریسی معیار، تحقیق، طلبہ کی معاونت اور کیمپس زندگی پر توجہ دیتا ہے۔",
  "Quality Education": "معیاری تعلیم",
  "Learn from experienced faculty across 22 teaching departments and 49 academic programs.":
    "22 تعلیمی شعبہ جات اور 49 تعلیمی پروگراموں میں تجربہ کار اساتذہ سے سیکھیں۔",
  "Research & Innovation": "تحقیق اور جدت",
  "Research centers, journals and funded projects create space for inquiry and practical impact.":
    "تحقیقی مراکز، جرائد اور فنڈ شدہ منصوبے تحقیق اور عملی اثر کے مواقع پیدا کرتے ہیں۔",
  "Support & Scholarships": "معاونت اور وظائف",
  "Merit-based and need-based support options are published through official university notices.":
    "میرٹ اور ضرورت کی بنیاد پر معاونت کے اختیارات سرکاری جامعہ نوٹسز کے ذریعے شائع کیے جاتے ہیں۔",
  "Campus Life": "کیمپس زندگی",
  "A main campus in Charbagh and two sub-campuses support a connected student community.":
    "چارباغ میں مرکزی کیمپس اور دو ذیلی کیمپسز ایک مربوط طلبہ برادری کو سہارا دیتے ہیں۔",
  "Academic departments": "تعلیمی شعبہ جات",
  "Explore our departments": "ہمارے شعبہ جات دیکھیں",
  "Discover the disciplines, faculty and programs that make up the University of Swat's academic community.":
    "جامعہ سوات کی تعلیمی برادری کے مضامین، اساتذہ اور پروگرام دریافت کریں۔",
  "View all departments": "تمام شعبہ جات دیکھیں",
  programs: "پروگرام",
  "Teaching departments": "تعلیمی شعبہ جات",
  "Academic programs": "تعلیمی پروگرام",
  "Explore research": "تحقیق دیکھیں",
  "Learn more": "مزید جانیں",
  "All services": "تمام خدمات",
  "Open the portals, offices and campus resources students use most often.":
    "وہ پورٹلز، دفاتر اور کیمپس وسائل کھولیں جو طلبہ سب سے زیادہ استعمال کرتے ہیں۔",
  "BS and professional degree programs": "بی ایس اور پیشہ ورانہ ڈگری پروگرام",
  "Advanced coursework and research": "اعلیٰ درسی کورسز اور تحقیق",
  "Original research and scholarship": "اصلی تحقیق اور علمی کام",
  "Admissions help": "داخلہ رہنمائی",
  "BS programs": "بی ایس پروگرام",
  "MS/MPhil programs": "ایم ایس/ایم فل پروگرام",
  "Doctoral programs": "ڈاکٹریٹ پروگرام",
  "Begin your journey at the University of Swat": "جامعہ سوات میں اپنے سفر کا آغاز کریں",
  "Explore undergraduate, MS/MPhil and PhD routes, review the admission process and prepare your application with confidence.":
    "انڈرگریجویٹ، ایم ایس/ایم فل اور پی ایچ ڈی راستے دیکھیں، داخلہ عمل کا جائزہ لیں اور اعتماد کے ساتھ درخواست تیار کریں۔",
  "Admission requirements, test requirements and deadlines are published in the current official notice.":
    "داخلہ تقاضے، ٹیسٹ کی شرائط اور آخری تاریخیں موجودہ سرکاری نوٹس میں شائع کی جاتی ہیں۔",
  "Choose your path": "اپنا راستہ منتخب کریں",
  "Questions before you apply?": "درخواست سے پہلے سوالات؟",
  "Clear answers to the questions students ask most often about admissions, tests, merit lists and financial support.":
    "داخلے، ٹیسٹ، میرٹ فہرستوں اور مالی معاونت کے بارے میں طلبہ کے عام سوالات کے واضح جوابات۔",
  "Entry tests": "داخلہ ٹیسٹ",
  "Merit lists": "میرٹ فہرستیں",
  "Choose your study level and program, review the current official notice, prepare the required documents and submit your application through the published University of Swat application procedure.":
    "اپنی تعلیمی سطح اور پروگرام منتخب کریں، موجودہ سرکاری نوٹس دیکھیں، مطلوبہ دستاویزات تیار کریں اور جامعہ سوات کے شائع شدہ طریقہ کار کے مطابق درخواست جمع کروائیں۔",
  "Undergraduate applicants should follow the requirements in the current BS admission notice. Postgraduate test requirements do not automatically apply to undergraduate programmes.":
    "انڈرگریجویٹ امیدواروں کو موجودہ بی ایس داخلہ نوٹس کی شرائط پر عمل کرنا چاہیے۔ پوسٹ گریجویٹ ٹیسٹ کی شرائط خود بخود انڈرگریجویٹ پروگراموں پر لاگو نہیں ہوتیں۔",
  "Test requirements depend on the current programme admission notice. Check the latest notice for the applicable test subjects and any exemption policy.":
    "ٹیسٹ کی شرائط موجودہ پروگرام داخلہ نوٹس پر منحصر ہیں۔ قابلِ اطلاق مضامین اور کسی بھی استثنیٰ کی پالیسی کے لیے تازہ ترین نوٹس دیکھیں۔",
  "Merit-based scholarships and need-based financial assistance may be available according to current university and government policy. Always confirm eligibility in the latest official notice.":
    "موجودہ جامعہ اور حکومتی پالیسی کے مطابق میرٹ پر مبنی وظائف اور ضرورت پر مبنی مالی معاونت دستیاب ہو سکتی ہے۔ اہلیت کی تصدیق ہمیشہ تازہ ترین سرکاری نوٹس سے کریں۔",
  "Where can I confirm deadlines and document requirements?": "آخری تاریخوں اور دستاویزات کی شرائط کی تصدیق کہاں سے کروں؟",
  "The current admission notice is the authoritative source for deadlines, eligibility and document requirements. Review it before submitting your application.":
    "آخری تاریخوں، اہلیت اور دستاویزات کی شرائط کے لیے موجودہ داخلہ نوٹس مستند ذریعہ ہے۔ درخواست جمع کروانے سے پہلے اس کا جائزہ لیں۔",
  Page: "صفحہ",
  Department: "شعبہ",
  Program: "پروگرام",
  News: "خبریں",
  Event: "تقریب",
  "Photo gallery": "فوٹو گیلری",
  "University in Pictures": "یونیورسٹی تصویروں میں",
  "Recent moments from conferences, ceremonies, research fieldwork and campus life at the University of Swat.":
    "یونیورسٹی آف سوات کی کانفرنسوں، تقریبات، تحقیقی دوروں اور کیمپس لائف کے حالیہ لمحات۔",
  "View full gallery": "مکمل گیلری دیکھیں",
  "View All": "سب دیکھیں",
  carousel: "کیروسل",
  "Open image": "تصویر کھولیں",
  "Close gallery": "گیلری بند کریں",
  "Previous image": "پچھلی تصویر",
  "Next image": "اگلی تصویر",
  "International conference address": "بین الاقوامی کانفرنس سے خطاب",
  "Convocation ceremony": "کانووکیشن تقریب",
  "Geology field excursion": "محکمہ ارضیات کا فیلڈ دورہ",
  "International MoU signing": "بین الاقوامی مفاہمت نامے پر دستخط",
  "Campus life": "کیمپس لائف",
  "Academic Council meeting": "اکیڈمک کونسل کا اجلاس",
  "Community partnership": "کمیونٹی شراکت داری",
  Bangladesh: "بنگلہ دیش",
  "Swat Valley": "وادی سوات",
  "3rd NCLCC 2026 opening session": "تیسری این سی ایل سی سی 2026 افتتاحی نشست",
  "Oceanic Realms exhibition": "اوشینک رئیلز نمائش",
  "Oceanic Realms student projects": "اوشینک رئیلز طلبہ منصوبے",
  "Guests at the Oceanic Realms exhibition": "اوشینک رئیلز نمائش میں مہمان",
  "3rd NCLCC 2026 conference": "تیسری این سی ایل سی سی 2026 کانفرنس",
  "Panel discussion at NCLCC 2026": "این سی ایل سی سی 2026 پینل مباحثہ",
  "Delegates at the conference": "کانفرنس میں وفود",
  "Address at the 3rd NCLCC 2026": "تیسری این سی ایل سی سی 2026 سے خطاب",

  // Command palette search
  "Search the University of Swat": "جامعہ سوات میں تلاش کریں",
  "Search departments, programs, staff and services":
    "شعبہ جات، پروگرام، عملہ اور خدمات تلاش کریں",
  "Popular searches": "مقبول تلاشیں",
  "Searching…": "تلاش جاری ہے…",
  "No matching results": "کوئی مماثل نتیجہ نہیں",
  "Try a different keyword, or press Enter to search all content.":
    "کوئی اور لفظ آزمائیں، یا تمام مواد تلاش کرنے کے لیے Enter دبائیں۔",
  results: "نتائج",
  "View all results": "تمام نتائج دیکھیں",
  Close: "بند کریں",
};

export function t(language: Language, english: string): string {
  if (language !== "ur") return english;
  return URDU_DICTIONARY[english] ?? english;
}
