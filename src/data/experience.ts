export type JourneyMilestone = {
  year: string;
  roleType: string;
  designation: string;
  organisation: string;
  responsibilities: string[];
  photo?: string;
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: "2023 – 2027",
    roleType: "Undergraduate Program",
    designation: "B.Tech — Electronics & Communication Engineering",
    organisation: "CSPIT, CHARUSAT",
    responsibilities: [
      "Completing undergraduate engineering coursework in VLSI circuit design, RF/microwave systems, and embedded microcontrollers.",
      "Participating as an active NSS volunteer and departmental student representative across university initiatives.",
    ],
  },
  {
    year: "2023 – 2025",
    roleType: "Departmental Coordination",
    designation: "Department Student Coordinator — NSS",
    organisation: "EC Department, CSPIT, CHARUSAT",
    responsibilities: [
      "Served as the operational liaison between EC Department students and faculty coordinators.",
      "Supported planning, scheduling, and execution of departmental academic and outreach activities.",
    ],
  },
  {
    year: "Aug 2024 – Sept 2025",
    roleType: "Appointed Executive Leadership",
    designation: "Chairperson — NSS Task Force (Student Executive Committee)",
    organisation: "CHARUSAT",
    responsibilities: [
      "Established the NSS Task Force governance model by structuring sub-committees and reporting workflows.",
      "Directed operational coordination across 15+ large-scale campus initiatives involving over 500 volunteers.",
      "Standardized documentation and cross-functional communication across participating institutes.",
    ],
  },
  {
    year: "May 2025 – June 2026",
    roleType: "Founding Chapter Leadership",
    designation: "Founding Chairperson — IEEE CASS Student Branch Chapter",
    organisation: "CHARUSAT",
    responsibilities: [
      "Founded the IEEE Circuits & Systems Society Student Branch Chapter and grew membership to 50+ active students.",
      "Planned and delivered 10+ technical workshops, expert talks, and semiconductor outreach events.",
      "Established chapter governance, executive roles, and annual technical programming.",
    ],
  },
  {
    year: "Dec 2025 – June 2026",
    roleType: "Teaching Appointment",
    designation: "Instructor & Teaching Assistant — CUUV101",
    organisation: "CHARUSAT",
    responsibilities: [
      "Facilitated structured academic and leadership-awareness sessions for 450+ first-year engineering students.",
      "Designed interactive learning modules and classroom activities to improve student engagement.",
      "Supported curriculum delivery, attendance tracking, and faculty coordination.",
    ],
  },
];

export const LEADERSHIP_PILLARS = [
  {
    code: "A",
    category: "Institutional Leadership",
    role: "Chairperson — NSS Task Force, CHARUSAT",
    summary:
      "Structured student executive committees and coordinated 500+ volunteers across 15+ campus-wide social and civic initiatives.",
  },
  {
    code: "B",
    category: "Technical Community Leadership",
    role: "Founding Chairperson — IEEE CASS Chapter",
    summary:
      "Founded the Circuits & Systems Society Student Branch Chapter, growing membership to 50+ active students and delivering 10+ technical workshops.",
  },
  {
    code: "C",
    category: "Event & Project Management",
    role: "Core Head — Semiconductor Summit 2.0",
    summary:
      "Directed core planning, speaker coordination, and stakeholder execution for CHARUSAT's Semiconductor Summit 2.0.",
  },
  {
    code: "D",
    category: "Creative & Communication Leadership",
    role: "Content & Social Media Lead — EC Dept & NSS Chronicle",
    summary:
      "Directed departmental digital branding and led design & publication of the two-year NSS activity report “सेवा, समर्पण, सफलता”.",
  },
];

export const EDUCATION_LIST = [
  {
    years: "2023 — 2027",
    descriptor: "Undergraduate Engineering",
    degree: "B.Tech — Electronics & Communication Engineering",
    school: "Charotar University of Science and Technology (CHARUSAT)",
    loc: "Anand, Gujarat",
  },
  {
    years: "2021 — 2023",
    descriptor: "Senior Secondary",
    degree: "Higher Secondary — Science Stream",
    school: "The Imperial Science School",
    loc: "Dhoraji, Gujarat",
  },
  {
    years: "2019 — 2021",
    descriptor: "Secondary School",
    degree: "Secondary Education",
    school: "The Imperial Science School",
    loc: "Dhoraji, Gujarat",
  },
  {
    years: "2014 — 2019",
    descriptor: "Primary Schooling",
    degree: "Primary Education",
    school: "J.B. Diamonds & KARP Impex Vidya Sankul",
    loc: "Surat, Gujarat",
  },
  {
    years: "2011 — 2014",
    descriptor: "Primary Schooling",
    degree: "Primary Education",
    school: "Shree Kailash Vidhyalay",
    loc: "Rajkot, Gujarat",
  },
];
