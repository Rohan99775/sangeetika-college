export interface BilingualText {
  hi: string;
  en: string;
}

export interface NavItem {
  href: string;
  label: BilingualText;
}

export interface TrustPillar {
  id: string;
  metric: BilingualText;
  title: BilingualText;
  description: BilingualText;
}

export interface DisciplineItem {
  id: "vocal" | "tabla" | "kathak" | "instrumental";
  title: BilingualText;
  subtitle: BilingualText;
  badge: BilingualText;
  description: BilingualText;
  highlights: { hi: string[]; en: string[] };
  levels: BilingualText;
  outcome: BilingualText;
}

export interface AcademicPathway {
  id: string;
  code: string;
  title: BilingualText;
  duration: BilingualText;
  description: BilingualText;
  eligibility: BilingualText;
}

export interface TimelineMilestone {
  year: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  highlight?: boolean;
}

export interface AchievementItem {
  id: string;
  category: "youth-festival" | "mahotsav" | "alumni";
  categoryLabel: BilingualText;
  year: BilingualText;
  title: BilingualText;
  location: BilingualText;
  summary: BilingualText;
  highlights: { hi: string[]; en: string[] };
}

export interface CampusLocation {
  id: string;
  name: BilingualText;
  address: BilingualText;
  focus: BilingualText;
  timings: BilingualText;
}

export const SITE_INFO = {
  brand: {
    hi: "संगीतिका संगीत महाविद्यालय, सीहोर",
    en: "Sangeetika Sangeet Mahavidyalaya, Sehore",
  },
  shortBrand: {
    hi: "संगीतिका संगीत महाविद्यालय",
    en: "Sangeetika Sangeet Mahavidyalaya",
  },
  city: {
    hi: "सीहोर, मध्य प्रदेश",
    en: "Sehore, Madhya Pradesh",
  },
  tagline: {
    hi: "साधना • सफलता • संगीत",
    en: "Sadhana • Safalta • Sangeet",
  },
  aishe: "C-29475",
  estYear: "1980",
  university: {
    hi: "राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय, ग्वालियर",
    en: "Raja Mansingh Tomar Music & Arts University, Gwalior",
  },
  sessions: {
    hi: "शैक्षणिक सत्र 2025–26 एवं 2026–27 हेतु प्रवेश प्रारंभ",
    en: "Admissions Open for Academic Session 2025–26 & 2026–27",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: { hi: "मुखपृष्ठ", en: "Home" } },
  { href: "/courses", label: { hi: "संगीत पाठ्यक्रम", en: "Courses" } },
  { href: "/heritage", label: { hi: "विरासत एवं गुरु", en: "Heritage & Guru" } },
  { href: "/achievements", label: { hi: "उपलब्धियां", en: "Achievements" } },
  {
    href: "/contact",
    label: { hi: "संपर्क एवं प्रवेश", en: "Contact & Admission" },
  },
];

export const UI_LABELS = {
  admissionCta: {
    hi: "प्रवेश हेतु संपर्क",
    en: "Admission Inquiry",
  },
  exploreCourses: {
    hi: "पाठ्यक्रम देखें",
    en: "Explore Courses",
  },
  bookCounseling: {
    hi: "प्रवेश परामर्श",
    en: "Book Counseling",
  },
  viewAllCourses: {
    hi: "सभी पाठ्यक्रम एवं पात्रता देखें",
    en: "Explore All Courses & Pathways",
  },
  viewFullHeritage: {
    hi: "संपूर्ण विरासत एवं गुरु परंपरा पढ़ें",
    en: "Read Our Complete Heritage & Lineage",
  },
  viewAllAchievements: {
    hi: "समस्त उपलब्धियां एवं उत्सव देखें",
    en: "Explore All Achievements & Milestones",
  },
  inquireForCourse: {
    hi: "इस पाठ्यक्रम हेतु परामर्श लें",
    en: "Inquire About This Discipline",
  },
  backToHome: {
    hi: "मुखपृष्ठ पर लौटें",
    en: "Back to Home",
  },
};

export const HERO_CONTENT = {
  eyebrow: {
    hi: "स्थापना 1980 • राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय, ग्वालियर से संबद्ध (AISHE: C-29475)",
    en: "Est. 1980 • Affiliated to Raja Mansingh Tomar Music & Arts University, Gwalior (AISHE: C-29475)",
  },
  headline: {
    hi: "शास्त्रीय संगीत की गुरुकुल परंपरा एवं विश्वविद्यालयीन शिक्षा का संगम",
    en: "Where the Timeless Gurukul Tradition Meets University-Recognized Music Education",
  },
  subheadline: {
    hi: "सीहोर में 45+ वर्षों की गौरवशाली संगीत विरासत के साथ शास्त्रीय गायन, तबला वादन, कथक नृत्य एवं वाद्य संगीत का प्रमाणित प्रशिक्षण — प्रत्यक्ष गुरु-शिष्य मार्गदर्शन, मंच प्रस्तुति कौशल और विश्वविद्यालयीन व शासकीय परीक्षा तैयारी के साथ।",
    en: "Carrying forward 45+ years of classical music heritage in Sehore with certified training in Classical Vocal, Tabla, Kathak Dance, and Instruments — uniting direct Gurukul mentorship, stage mastery, and university & government exam preparation.",
  },
  crestLabel: {
    hi: "गुरु-शिष्य परंपरा",
    en: "Guru-Shishya Parampara",
  },
  crestYears: {
    hi: "45+ वर्षों की साधना",
    en: "45+ Years of Legacy",
  },
  crestSubnote: {
    hi: "स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी द्वारा स्थापित",
    en: "Founded by Late Pt. Shri Vasudev Prasad Mishra ji",
  },
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "legacy",
    metric: { hi: "1980 से स्थापित", en: "Est. 1980" },
    title: { hi: "45+ वर्षों की गौरवशाली परंपरा", en: "45+ Years Legacy" },
    description: {
      hi: "सीहोर में शास्त्रीय संगीत और ललित कलाओं के संरक्षण का अग्रणी संस्थान।",
      en: "Sehore's pioneering institution preserving Indian classical music & performing arts.",
    },
  },
  {
    id: "rmtu",
    metric: { hi: "AISHE: C-29475", en: "AISHE: C-29475" },
    title: { hi: "RMTU ग्वालियर से संबद्ध", en: "Affiliated to RMTU, Gwalior" },
    description: {
      hi: "मान्यता प्राप्त डिप्लोमा, स्नातक (BPA) एवं स्नातकोत्तर (M.A.) उपाधियाँ।",
      en: "University-recognized Diploma, BPA, and M.A. Music degree programs.",
    },
  },
  {
    id: "gurukul",
    metric: { hi: "प्रत्यक्ष मार्गदर्शन", en: "Direct Mentorship" },
    title: { hi: "गुरुकुल पद्धति", en: "Gurukul Tradition" },
    description: {
      hi: "व्यक्तिगत रियाज़ सुधार, मंच आत्मविश्वास एवं अनुशासित संगीत साधना।",
      en: "Personal riyaz refinement, stage confidence, and disciplined musical training.",
    },
  },
  {
    id: "social-mission",
    metric: { hi: "सामाजिक संकल्प", en: "Social Mission" },
    title: {
      hi: "निर्धन विद्यार्थियों हेतु निःशुल्क शिक्षा योजना",
      en: "Free Education for Underprivileged Students",
    },
    description: {
      hi: "आर्थिक रूप से कमजोर प्रतिभाशाली विद्यार्थियों को निःशुल्क संगीत प्रशिक्षण।",
      en: "Dedicated fee-waiver and scholarship schemes for economically deserving talent.",
    },
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "vocal",
    title: { hi: "शास्त्रीय गायन", en: "Classical Vocal" },
    subtitle: {
      hi: "राग, आलाप, तान, खयाल एवं सुगम-भक्ति संगीत",
      en: "Raag, Alap, Taan, Khayal, Light & Devotional Music",
    },
    badge: { hi: "गायन संकाय", en: "Vocal Faculty" },
    description: {
      hi: "स्वर शुद्धि, तानपूरा साधना और पारंपरिक घरानेदार गायकी के आधार पर विलंबित व द्रुत खयाल, आलाप-तान, भजन, ग़ज़ल एवं लोक-सुगम संगीत का क्रमिक प्रशिक्षण।",
      en: "Structured training rooted in pure swara culture and tanpura riyaz — mastering Raag grammar, Vilambit & Drut Khayal, Alap, Taan, along with devotional and light classical forms.",
    },
    highlights: {
      hi: [
        "स्वर-अलंकार, पलटे और शुद्ध तानपूरा रियाज़",
        "राग विस्तार, बड़ा-छोटा खयाल, आलाप एवं तान प्रस्तार",
        "सुगम संगीत, भजन, लोकगीत एवं मंचीय गायन प्रस्तुति",
        "विश्वविद्यालयीन प्रायोगिक एवं शास्त्र (थ्योरी) परीक्षा तैयारी",
      ],
      en: [
        "Swara precision, alankar drills, and authentic tanpura riyaz",
        "Raag elaboration, Vilambit & Drut Khayal, Alap, and Taan mastery",
        "Light classical, devotional bhajan, and stage concert readiness",
        "Complete university practical & musicology theory preparation",
      ],
    },
    levels: {
      hi: "प्रारंभिक • डिप्लोमा • BPA • M.A. गायन",
      en: "Foundation • Diploma • BPA • M.A. Vocal",
    },
    outcome: {
      hi: "मंचीय कलाकार, युवा उत्सव प्रतिभागी एवं शासकीय संगीत शिक्षक चयन हेतु सुदृढ़ आधार।",
      en: "Builds a strong foundation for concert performance, Youth Festivals, and Govt. Music Teacher careers.",
    },
  },
  {
    id: "tabla",
    title: { hi: "तबला वादन", en: "Tabla Percussion" },
    subtitle: {
      hi: "ताल, लय, एकल वादन एवं संगत निपुणता",
      en: "Taal, Laya, Solo & Accompaniment Mastery",
    },
    badge: { hi: "अवनद्ध वाद्य संकाय", en: "Percussion Faculty" },
    description: {
      hi: "हाथों की शुद्ध निकास तकनीक, लयकारी, कायदा, पेशकार, रेला, टुकड़े-चक्रदार एवं गायन-नृत्य के साथ सशक्त संगत का पारंपरिक एवं शैक्षणिक अभ्यास।",
      en: "Classical percussion mastery covering crisp hand technique (nikas), laykari, peshkar, kayda, rela, tukda-chakradhar, solo presentation, and sensitive vocal/dance accompaniment.",
    },
    highlights: {
      hi: [
        "शुद्ध बोल निकास, बायाँ-दायाँ संतुलन एवं लय नियंत्रण",
        "पेशकार, कायदा, पलटा, रेला, गत एवं चक्रदार रचनाएँ",
        "शास्त्रीय गायन, वाद्य व कथक के साथ लाइव संगत प्रशिक्षण",
        "तालों का शास्त्रोक्त ज्ञान, लिपिलेखन एवं मंच वादन",
      ],
      en: [
        "Crisp bol articulation, bayan-dayan balance, and laya steadiness",
        "Peshkar, kayda, palta, rela, gat, and chakradhar compositions",
        "Live accompaniment training with Classical Vocal and Kathak",
        "Taal notation, rhythmic mathematics, and solo concert skills",
      ],
    },
    levels: {
      hi: "प्रारंभिक • डिप्लोमा • BPA • M.A. तबला",
      en: "Foundation • Diploma • BPA • M.A. Tabla",
    },
    outcome: {
      hi: "एकल तबला वादक, विश्वविद्यालयीन संगतकार एवं संगीत प्रशिक्षक के रूप में उत्कृष्ट तैयारी।",
      en: "Prepares confident solo percussionists, concert accompanists, and academic rhythm educators.",
    },
  },
  {
    id: "kathak",
    title: { hi: "कथक नृत्य", en: "Kathak Dance" },
    subtitle: {
      hi: "भाव, मुद्रा, तत्कार, कथावाचन एवं मंच प्रस्तुति",
      en: "Bhav, Mudra, Tatkar, Storytelling & Stage Performance",
    },
    badge: { hi: "नृत्य संकाय", en: "Classical Dance Faculty" },
    description: {
      hi: "घुंघरू की मधुर लय, सशक्त तत्कार, चक्कर, हस्त मुद्राएँ, अभिनय एवं पौराणिक कथावाचन के माध्यम से भारतीय शास्त्रीय नृत्य की संपूर्ण साधना।",
      en: "Complete training in North Indian classical Kathak — uniting rhythmic tatkar footwork, graceful chakkars, expressive hastak mudras, abhinaya storytelling, and commanding stage presence.",
    },
    highlights: {
      hi: [
        "तत्कार, लयकारी, तिहाई, तोड़े-टुकड़े एवं परन अभ्यास",
        "हस्त मुद्रा, ग्रीवा-दृष्टि संचालन एवं भाव-अभिनय",
        "ठाट, आमद, सलामी एवं ठुमरी-भजन पर कथात्मक प्रस्तुति",
        "अंतर-विश्वविद्यालयीन प्रतियोगिताओं एवं मंच हेतु विशेष तैयारी",
      ],
      en: [
        "Tatkar footwork, rhythmic tihais, todas, tukdas, and parans",
        "Mudras, posture grace, eye movement, and expressive abhinaya",
        "Thaat, aamad, salami, and narrative choreography on thumri & bhajan",
        "Dedicated preparation for inter-university competitions & recitals",
      ],
    },
    levels: {
      hi: "प्रारंभिक • डिप्लोमा • BPA • M.A. कथक",
      en: "Foundation • Diploma • BPA • M.A. Kathak",
    },
    outcome: {
      hi: "शास्त्रीय नृत्यांगना/नर्तक, कोरियोग्राफर एवं कला शिक्षक बनने का प्रमाणित मार्ग।",
      en: "Equips learners to shine as classical performers, choreographers, and certified dance educators.",
    },
  },
  {
    id: "instrumental",
    title: { hi: "वाद्य संगीत", en: "Instrumental Music" },
    subtitle: {
      hi: "हारमोनियम, गिटार, बांसुरी एवं शास्त्रीय/पाश्चात्य वाद्य",
      en: "Harmonium, Guitar, Flute & Classical/Western Instruments",
    },
    badge: { hi: "वाद्य संकाय", en: "Instrumental Faculty" },
    description: {
      hi: "हारमोनियम, बांसुरी, गिटार एवं अन्य शास्त्रीय-आधुनिक वाद्यों पर रागदारी, स्वर संयोजन, कॉर्ड्स और एकल व संगत वादन का व्यवहारिक शिक्षण।",
      en: "Hands-on instrumental instruction across Harmonium, Bansuri Flute, Guitar, and classical/contemporary instruments — blending raag aesthetics, melody phrasing, chords, and ensemble play.",
    },
    highlights: {
      hi: [
        "हारमोनियम: स्वर संगति, राग वादन, भजन एवं गायन संगत",
        "बांसुरी (फ्लूट): फूँक नियंत्रण, मींड, गमक एवं राग प्रस्तुति",
        "गिटार: स्केल्स, कॉर्ड प्रोग्रेशन, रिदम एवं भारतीय-पाश्चात्य धुनें",
        "युवा उत्सव एवं लाइव ऑर्केस्ट्रा/ऑडिशन हेतु विशेष अभ्यास",
      ],
      en: [
        "Harmonium: swara accompaniment, raag playing, and concert support",
        "Flute (Bansuri): breath mastery, meend, gamak, and classical phrasing",
        "Guitar: scales, chord progressions, rhythm, and Indian-Western repertoire",
        "Targeted coaching for Youth Festivals, auditions, and ensemble concerts",
      ],
    },
    levels: {
      hi: "रुचि बैच • प्रारंभिक • डिप्लोमा • प्रमाण-पत्र",
      en: "Hobby Batches • Foundation • Diploma • Certificate",
    },
    outcome: {
      hi: "विद्यालय-महाविद्यालय प्रतियोगिताओं, ऑडिशन और स्वतंत्र वाद्य कलाकार के रूप में दक्षता।",
      en: "Develops versatile instrumentalists ready for collegiate stages, auditions, and independent artistry.",
    },
  },
];

export const ACADEMIC_PATHWAYS: AcademicPathway[] = [
  {
    id: "foundation",
    code: "01",
    title: {
      hi: "प्रारंभिक एवं रुचि पाठ्यक्रम",
      en: "Foundation & Hobby Batches",
    },
    duration: { hi: "6 माह – 2 वर्ष", en: "6 Months – 2 Years" },
    description: {
      hi: "बच्चों, विद्यार्थियों एवं संगीत प्रेमियों के लिए स्वर, ताल और नृत्य की सुदृढ़ नींव।",
      en: "Structured foundation in swara, rhythm, and movement for young learners and hobbyists.",
    },
    eligibility: { hi: "सभी आयु वर्ग हेतु खुला", en: "Open to all age groups" },
  },
  {
    id: "diploma",
    code: "02",
    title: {
      hi: "डिप्लोमा इन परफॉर्मिंग आर्ट्स",
      en: "Diploma in Performing Arts",
    },
    duration: { hi: "1 – 2 वर्ष (RMTU संबद्ध)", en: "1 – 2 Years (RMTU Affiliated)" },
    description: {
      hi: "विश्वविद्यालयीन पाठ्यक्रम के अनुसार गायन, तबला, कथक अथवा वाद्य में प्रमाणित डिप्लोमा।",
      en: "University-affiliated diploma building rigorous practical and theoretical command.",
    },
    eligibility: { hi: "न्यूनतम आधारभूत संगीत रुचि", en: "Foundational musical aptitude" },
  },
  {
    id: "bpa",
    code: "03",
    title: {
      hi: "स्नातक पाठ्यक्रम (BPA)",
      en: "Bachelor of Performing Arts (BPA)",
    },
    duration: { hi: "3 / 4 वर्षीय स्नातक डिग्री", en: "3 / 4-Year Undergraduate Degree" },
    description: {
      hi: "राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय, ग्वालियर से संबद्ध पूर्णकालिक संगीत स्नातक उपाधि।",
      en: "Full undergraduate performing arts degree affiliated to RMTU, Gwalior.",
    },
    eligibility: { hi: "10+2 उत्तीर्ण विद्यार्थी", en: "10+2 pass candidates" },
  },
  {
    id: "ma",
    code: "04",
    title: {
      hi: "स्नातकोत्तर पाठ्यक्रम (M.A. संगीत)",
      en: "Master of Arts (M.A. Music)",
    },
    duration: { hi: "2 वर्षीय स्नातकोत्तर डिग्री", en: "2-Year Postgraduate Degree" },
    description: {
      hi: "उच्चस्तरीय राग-ताल शोध, मंचीय दक्षता तथा महाविद्यालयीन व शासकीय शिक्षण करियर हेतु विशेषज्ञता।",
      en: "Advanced specialization for concert artistry, research, and university/government teaching careers.",
    },
    eligibility: {
      hi: "संबंधित विषय में स्नातक (BPA / B.A. संगीत)",
      en: "Graduate in Music (BPA / B.A. Music)",
    },
  },
  {
    id: "competitive",
    code: "05",
    title: {
      hi: "युवा उत्सव, ऑडिशन एवं शासकीय संगीत शिक्षक परीक्षा मार्गदर्शन",
      en: "Youth Festival, Audition & Govt. Music Teacher Exam Guidance",
    },
    duration: { hi: "विशेष मार्गदर्शन बैच", en: "Focused Mentorship Batches" },
    description: {
      hi: "अंतर-महाविद्यालयीन युवा उत्सव, आकाशवाणी/मंच ऑडिशन एवं MP वर्ग-1/2/3 व KVS/NVS संगीत शिक्षक परीक्षाओं की विशिष्ट तैयारी।",
      en: "Targeted mentorship for Inter-University Youth Festivals, stage auditions, and Government Music Teacher recruitment exams.",
    },
    eligibility: {
      hi: "प्रतियोगी एवं करियर उन्मुख विद्यार्थी",
      en: "Aspiring competitors & teaching candidates",
    },
  },
];

export const SOCIAL_MISSION = {
  eyebrow: {
    hi: "संस्थान का सामाजिक संकल्प",
    en: "Institutional Social Commitment",
  },
  title: {
    hi: "निर्धन एवं प्रतिभाशाली विद्यार्थियों हेतु निःशुल्क शिक्षा योजनाएँ",
    en: "Free Education Schemes for Economically Underprivileged Students",
  },
  description: {
    hi: "संगीत साधना किसी भी प्रतिभा के लिए आर्थिक सीमाओं में बंधी न रहे — इसी संकल्प के साथ संगीतिका संगीत महाविद्यालय, सीहोर द्वारा आर्थिक रूप से कमजोर एवं समर्पित विद्यार्थियों को निःशुल्क संगीत प्रशिक्षण, परीक्षा मार्गदर्शन और वाद्य अभ्यास की सुविधा उपलब्ध कराई जाती है।",
    en: "Guided by the belief that financial constraints should never silence genuine talent, Sangeetika Sangeet Mahavidyalaya, Sehore offers dedicated Free Education Schemes providing tuition-free classical training, exam guidance, and practice support to economically underprivileged learners.",
  },
  points: {
    hi: [
      "आर्थिक रूप से कमजोर परिवारों के विद्यार्थियों को शुल्क मुक्ति",
      "विश्वविद्यालयीन परीक्षा एवं युवा उत्सव हेतु समान गुरुकुल मार्गदर्शन",
      "संस्थान में अभ्यास एवं मंच प्रस्तुति के पूर्ण अवसर",
    ],
    en: [
      "Tuition-free classical training for economically deserving students",
      "Equal Gurukul mentorship for university exams & Youth Festivals",
      "Full access to institutional practice sessions and stage platforms",
    ],
  },
  cta: {
    hi: "निःशुल्क योजना हेतु जानकारी प्राप्त करें",
    en: "Inquire About Free Education Support",
  },
};

export const HERITAGE_TIMELINE: TimelineMilestone[] = [
  {
    year: { hi: "1980", en: "1980" },
    title: {
      hi: "सीहोर में संगीतिका की स्थापना",
      en: "Foundation in Sehore",
    },
    subtitle: {
      hi: "संस्थापक: स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी",
      en: "Founder: Late Pt. Shri Vasudev Prasad Mishra ji",
    },
    description: {
      hi: "शास्त्रीय संगीत को जन-जन तक पहुँचाने और गुरुकुल परंपरा को जीवंत रखने के पावन उद्देश्य से स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी ने सीहोर में संगीतिका संगीत महाविद्यालय की नींव रखी।",
      en: "Late Pt. Shri Vasudev Prasad Mishra ji founded Sangeetika in Sehore with a sacred vision to preserve Indian classical music and nurture students through authentic Gurukul discipline.",
    },
  },
  {
    year: { hi: "1990–1993", en: "1990–1993" },
    title: {
      hi: "संस्थागत मान्यता एवं खैरागढ़ विश्वविद्यालय से संबद्धता",
      en: "Institutional Recognition & Khairagarh Affiliation",
    },
    subtitle: {
      hi: "इंदिरा कला संगीत विश्वविद्यालय, खैरागढ़",
      en: "Indira Kala Sangeet Vishwavidyalaya, Khairagarh",
    },
    description: {
      hi: "संस्थान की उच्च शैक्षणिक गुणवत्ता को मान्यता प्राप्त हुई और एशिया के प्रसिद्ध इंदिरा कला संगीत विश्वविद्यालय, खैरागढ़ से संबद्धता स्थापित हुई, जिससे सीहोर के विद्यार्थियों को प्रमाणित संगीत शिक्षा मिली।",
      en: "The institution earned formal academic recognition and affiliation with Asia's renowned Indira Kala Sangeet Vishwavidyalaya, Khairagarh, opening certified university pathways for Sehore's youth.",
    },
  },
  {
    year: { hi: "2009–वर्तमान", en: "2009–Present" },
    title: {
      hi: "राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय से संबद्धता",
      en: "Affiliation with RMTU, Gwalior",
    },
    subtitle: {
      hi: "RMTU ग्वालियर • AISHE कोड: C-29475",
      en: "Raja Mansingh Tomar Music & Arts University • AISHE: C-29475",
    },
    description: {
      hi: "मध्य प्रदेश के प्रतिष्ठित राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय, ग्वालियर से निरंतर संबद्धता के साथ डिप्लोमा, BPA और M.A. संगीत पाठ्यक्रमों का सफल संचालन।",
      en: "Continuous affiliation with Raja Mansingh Tomar Music & Arts University (RMTU), Gwalior, offering recognized Diploma, BPA, and M.A. Music programs under AISHE C-29475.",
    },
  },
  {
    year: { hi: "जून 2025", en: "June 2025" },
    title: {
      hi: "मरणोपरांत 'संगीत विद् सम्मान' से अलंकरण",
      en: "Posthumous 'Sangeet Vid Samman' Conferred",
    },
    subtitle: {
      hi: "स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी की अमर विरासत को नमन",
      en: "Honoring the Immortal Legacy of Late Pt. Vasudev Prasad Mishra ji",
    },
    description: {
      hi: "शास्त्रीय संगीत शिक्षा में आजीवन योगदान और हजारों शिष्यों के निर्माण हेतु जून 2025 में संस्थापक स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी को प्रतिष्ठित 'संगीत विद् सम्मान' (मरणोपरांत) से सम्मानित किया गया।",
      en: "In June 2025, founder Late Pt. Shri Vasudev Prasad Mishra ji was posthumously honored with the prestigious 'Sangeet Vid Samman' in recognition of his lifelong service to classical music education.",
    },
    highlight: true,
  },
];

export const LEAD_GURU = {
  eyebrow: {
    hi: "प्रमुख गुरु एवं प्राचार्य मार्गदर्शन",
    en: "Principal Guru & Mentorship Spotlight",
  },
  name: {
    hi: "प्रमुख गुरु श्री मांगीलाल ठाकुर जी",
    en: "Principal Guru Shri Mangilal Thakur ji",
  },
  role: {
    hi: "प्रमुख गुरु एवं संरक्षक • संगीतिका संगीत महाविद्यालय, सीहोर",
    en: "Principal Guru & Torchbearer • Sangeetika Sangeet Mahavidyalaya, Sehore",
  },
  quote: {
    hi: "संगीत केवल परीक्षा का विषय नहीं, यह जीवन को संवारने वाली साधना है — जहाँ गुरु का स्नेह और शिष्य का समर्पण मिलकर सुर को अमर बनाते हैं।",
    en: "Music is not merely an academic subject; it is a lifelong sadhana where a guru's devotion and a disciple's discipline unite to create timeless artistry.",
  },
  bio: {
    hi: "संस्थापक स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी के संगीत-सपनों और गुरुकुल आदर्शों को आजीवन समर्पण के साथ आगे बढ़ाते हुए प्रमुख गुरु श्री मांगीलाल ठाकुर जी ने सीहोर में सैकड़ों विद्यार्थियों को स्वर, ताल और मंच अनुशासन की शिक्षा दी है।",
    en: "Carrying forward the revered vision of Late Pt. Vasudev Prasad Mishra ji with lifelong dedication, Principal Guru Shri Mangilal Thakur ji personally guides every generation of learners in riyaz, stage confidence, university competitions, and meaningful music careers.",
  },
  pillars: {
    hi: [
      {
        title: "गुरुकुल विरासत के वाहक",
        desc: "पं. वासुदेव प्रसाद मिश्रा जी के मूल्यों एवं पारंपरिक रियाज़ पद्धति का निरंतर संरक्षण।",
      },
      {
        title: "व्यक्तिगत शिष्य मार्गदर्शन",
        desc: "प्रत्येक विद्यार्थी की स्वर-लय क्षमता के अनुरूप आत्मीय एवं अनुशासित प्रशिक्षण।",
      },
      {
        title: "प्रतियोगिता एवं करियर निर्माण",
        desc: "युवा उत्सव, विश्वविद्यालयीन परीक्षाओं और शासकीय संगीत शिक्षक चयन हेतु सटीक दिशा।",
      },
    ],
    en: [
      {
        title: "Custodian of the Founder's Vision",
        desc: "Faithfully preserving Pt. Vasudev Prasad Mishra ji's classical ethos and Gurukul standards.",
      },
      {
        title: "Personal One-on-One Mentorship",
        desc: "Attentive guidance tailored to each student's vocal, percussive, or dance progression.",
      },
      {
        title: "Competition & Career Mentorship",
        desc: "Proven coaching for Youth Festivals, university honors, and Govt. Music Teacher careers.",
      },
    ],
  },
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "youth-festival-2025-26",
    category: "youth-festival",
    categoryLabel: { hi: "युवा उत्सव 2025–26", en: "Youth Festival 2025–26" },
    year: { hi: "सत्र 2025–26", en: "Session 2025–26" },
    title: {
      hi: "बरकतउल्ला विश्वविद्यालय अंतर-जिला एवं अंतर-विश्वविद्यालयीन युवा उत्सव उपलब्धियाँ",
      en: "Barkatullah University Inter-District & Inter-University Youth Festival Honors",
    },
    location: {
      hi: "सीहोर एवं भोपाल संभाग",
      en: "Sehore District & Barkatullah University",
    },
    summary: {
      hi: "संगीतिका के प्रशिक्षित विद्यार्थियों ने बरकतउल्ला विश्वविद्यालय अंतर-जिला एवं अंतर-विश्वविद्यालयीन युवा उत्सव 2025–26 में शास्त्रीय गायन, सुगम संगीत, तबला, बांसुरी एवं समूहगान विधाओं में उत्कृष्ट प्रदर्शन कर सीहोर का गौरव बढ़ाया।",
      en: "Students mentored at Sangeetika delivered standout performances across the Barkatullah University Inter-District and Inter-University Youth Festival 2025–26, bringing distinction to Sehore across multiple classical and ensemble categories.",
    },
    highlights: {
      hi: [
        "शास्त्रीय गायन एवं सुगम संगीत में उल्लेखनीय स्थान",
        "तबला एवं बांसुरी (वाद्य संगीत) में प्रभावशाली मंचीय प्रस्तुति",
        "समूहगान (भारतीय) में सामूहिक लय-सुर की सराहना",
      ],
      en: [
        "Distinguished honors in Classical Vocal & Light Vocal Music",
        "Commanding instrumental presentations in Tabla & Bansuri Flute",
        "Acclaimed harmony and discipline in Indian Group Song",
      ],
    },
  },
  {
    id: "guru-purnima-mahotsav",
    category: "mahotsav",
    categoryLabel: { hi: "वार्षिक महोत्सव", en: "Annual Mahotsav" },
    year: { hi: "प्रतिवर्ष आषाढ़ पूर्णिमा", en: "Annual Tradition" },
    title: {
      hi: "गुरु पूर्णिमा महोत्सव — सिंधी कॉलोनी, सीहोर",
      en: "Guru Purnima Mahotsav — Sindhi Colony, Sehore",
    },
    location: {
      hi: "सिंधी कॉलोनी परिसर, सीहोर",
      en: "Sindhi Colony Campus, Sehore",
    },
    summary: {
      hi: "सिंधी कॉलोनी, सीहोर में प्रतिवर्ष आयोजित होने वाला भव्य गुरु पूर्णिमा महोत्सव गुरु-शिष्य परंपरा का जीवंत उत्सव है, जहाँ नवोदित विद्यार्थियों से लेकर वरिष्ठ पूर्व छात्र स्वरांजलि एवं नृत्य-वादन प्रस्तुति देते हैं।",
      en: "Hosted annually at Sindhi Colony, Sehore, the Guru Purnima Mahotsav celebrates the sacred Guru-Shishya bond through live classical recitals, vocal-tabla ensembles, Kathak presentations, and alumni tributes.",
    },
    highlights: {
      hi: [
        "गुरु पूजन, दीप प्रज्वलन एवं शास्त्रीय स्वरांजलि सभा",
        "वरिष्ठ व कनिष्ठ विद्यार्थियों को लाइव मंच प्रस्तुति का अवसर",
        "सीहोर के कला प्रेमियों एवं पूर्व छात्रों का आत्मीय समागम",
      ],
      en: [
        "Traditional Guru Vandana, lamp lighting, and classical swaranjali",
        "Live stage platform for both budding learners and senior performers",
        "Warm annual reunion of Sehore's art patrons and institution alumni",
      ],
    },
  },
  {
    id: "alumni-selected-artists",
    category: "alumni",
    categoryLabel: {
      hi: "पूर्व छात्र एवं चयनित कलाकार",
      en: "Alumni & Selected Artists",
    },
    year: { hi: "1980 से निरंतर", en: "Legacy Since 1980" },
    title: {
      hi: "सैकड़ों विद्यार्थी शासकीय संगीत शिक्षक, विश्वविद्यालयीन पदों एवं स्वतंत्र मंच पर प्रतिष्ठित",
      en: "Hundreds of Alumni in Govt. Music Teaching, University Roles & Independent Performance",
    },
    location: {
      hi: "मध्य प्रदेश एवं राष्ट्रव्यापी",
      en: "Across Madhya Pradesh & India",
    },
    summary: {
      hi: "चार दशकों से अधिक की साधना का प्रत्यक्ष प्रमाण संगीतिका के वे सैकड़ों पूर्व छात्र हैं जो आज शासकीय विद्यालयों में संगीत शिक्षक, विश्वविद्यालयीन शिक्षा क्षेत्र और स्वतंत्र मंचीय कलाकार के रूप में सेवारत हैं।",
      en: "The truest reflection of Sangeetika's 45+ year legacy is its thriving alumni community — hundreds of students serving in government music teaching roles, university academic positions, and independent performing careers.",
    },
    highlights: {
      hi: [
        "शासकीय विद्यालयों एवं केंद्रीय संस्थानों में संगीत शिक्षक चयन",
        "विश्वविद्यालयीन कला संकायों एवं सांस्कृतिक विभागों में योगदान",
        "स्वतंत्र शास्त्रीय गायक, तबला वादक, कथक कलाकार एवं संगीत प्रशिक्षक",
      ],
      en: [
        "Consistent placements in government school & institutional music teaching roles",
        "Alumni contributing across university music faculties and cultural bodies",
        "Accomplished independent vocalists, tabla artists, Kathak dancers & educators",
      ],
    },
  },
];

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: "sindhi-colony",
    name: {
      hi: "सिंधी कॉलोनी परिसर",
      en: "Sindhi Colony Campus",
    },
    address: {
      hi: "सिंधी कॉलोनी, सीहोर, मध्य प्रदेश",
      en: "Sindhi Colony, Sehore, Madhya Pradesh",
    },
    focus: {
      hi: "पारंपरिक गुरुकुल कक्षाएँ, गुरु पूर्णिमा महोत्सव एवं प्रत्यक्ष रियाज़ मार्गदर्शन",
      en: "Traditional Gurukul classes, Guru Purnima Mahotsav & direct riyaz mentorship",
    },
    timings: {
      hi: "प्रातः एवं सायंकालीन बैच उपलब्ध",
      en: "Morning & Evening Batches Available",
    },
  },
  {
    id: "awadhpuri",
    name: {
      hi: "अवधपुरी परिसर",
      en: "Awadhpuri Campus",
    },
    address: {
      hi: "अवधपुरी (शासकीय कन्या महाविद्यालय के सामने), सीहोर, मध्य प्रदेश",
      en: "Awadhpuri (Opp. Govt. Girls College), Sehore, Madhya Pradesh",
    },
    focus: {
      hi: "विश्वविद्यालयीन डिग्री कक्षाएँ (डिप्लोमा, BPA, M.A.) एवं प्रवेश परामर्श केंद्र",
      en: "University degree classes (Diploma, BPA, M.A.) & Admission Counseling Desk",
    },
    timings: {
      hi: "सोमवार – शनिवार • प्रवेश एवं परामर्श हेतु खुला",
      en: "Monday – Saturday • Open for Admission & Counseling",
    },
  },
];

export const FORM_OPTIONS = {
  disciplines: [
    { value: "vocal", label: { hi: "शास्त्रीय गायन (Vocal)", en: "Classical Vocal" } },
    { value: "tabla", label: { hi: "तबला वादन (Tabla)", en: "Tabla Percussion" } },
    { value: "kathak", label: { hi: "कथक नृत्य (Kathak)", en: "Kathak Dance" } },
    { value: "harmonium", label: { hi: "हारमोनियम (Harmonium)", en: "Harmonium" } },
    { value: "guitar", label: { hi: "गिटार (Guitar)", en: "Guitar" } },
    { value: "flute", label: { hi: "बांसुरी / अन्य वाद्य (Flute / Instrumental)", en: "Flute / Instrumental" } },
  ],
  levels: [
    {
      value: "hobby-foundation",
      label: { hi: "प्रारंभिक / रुचि बैच (Hobby / Foundation)", en: "Hobby / Foundation Batch" },
    },
    {
      value: "diploma",
      label: { hi: "डिप्लोमा इन परफॉर्मिंग आर्ट्स (Diploma)", en: "Diploma in Performing Arts" },
    },
    {
      value: "bpa",
      label: { hi: "स्नातक पाठ्यक्रम (BPA)", en: "Bachelor of Performing Arts (BPA)" },
    },
    {
      value: "ma",
      label: { hi: "स्नातकोत्तर पाठ्यक्रम (M.A. Music)", en: "Master of Arts (M.A. Music)" },
    },
  ],
};

export const ADMISSION_FAQS = [
  {
    q: {
      hi: "क्या नए विद्यार्थियों के लिए पूर्व संगीत ज्ञान आवश्यक है?",
      en: "Is prior musical training required to join?",
    },
    a: {
      hi: "प्रारंभिक एवं रुचि बैच के लिए किसी पूर्व अनुभव की आवश्यकता नहीं है। विश्वविद्यालयीन पाठ्यक्रम (डिप्लोमा, BPA, M.A.) के लिए पात्रता के अनुसार प्रवेश परामर्श दिया जाता है।",
      en: "No prior experience is needed for Foundation and Hobby batches. For university-affiliated Diploma, BPA, and M.A. Music programs, eligibility is guided during counseling.",
    },
  },
  {
    q: {
      hi: "क्या यहाँ से प्राप्त डिप्लोमा और डिग्री शासकीय नौकरियों में मान्य हैं?",
      en: "Are the Diploma and degrees valid for government teaching jobs?",
    },
    a: {
      hi: "हाँ, महाविद्यालय राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय, ग्वालियर (AISHE: C-29475) से संबद्ध है, जिसकी उपाधियाँ विश्वविद्यालयीन व शासकीय संगीत शिक्षक चयन हेतु मान्य हैं।",
      en: "Yes, the college is affiliated with Raja Mansingh Tomar Music & Arts University, Gwalior (AISHE: C-29475), whose degrees are recognized for university progression and government music teacher recruitment.",
    },
  },
  {
    q: {
      hi: "निर्धन विद्यार्थियों के लिए निःशुल्क शिक्षा योजना का लाभ कैसे मिल सकता है?",
      en: "How can economically underprivileged students apply for the Free Education Scheme?",
    },
    a: {
      hi: "प्रवेश परामर्श फॉर्म में संदेश लिखकर अथवा सीधे अवधपुरी / सिंधी कॉलोनी परिसर में प्रमुख गुरु जी से भेंट कर आप निःशुल्क शिक्षा योजना की पात्रता एवं प्रक्रिया जान सकते हैं।",
      en: "You may mention your request in the Admission Inquiry form or visit our Awadhpuri / Sindhi Colony campus to meet Principal Guru ji for fee-waiver guidance.",
    },
  },
];
