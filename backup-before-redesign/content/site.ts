export const SITE = {
  name: "The Institute for Government and Public Affairs",
  short: "The Institute",
  url: "https://igpa.org.np",
  description:
    "The Institute for Government and Public Affairs is a Kathmandu policy institute working on how government decides and delivers: investment and PPPs, public finance, institutions and inclusive growth, at federal, provincial and local level.",
  email: "info@igpa.org.np",
  phone: "(+977) 980 814 6317",
  phoneHref: "tel:+9779808146317",
  address: "Lainchaur, Kathmandu, Nepal",
  registration:
    "A not-for-profit policy institute in Kathmandu. Registered with the Office of the Company Registrar, no. 281260/078/079 (January 2022). PAN 610188925. Member, Social Welfare Council.",
  /** Set to the file path (for example "/profile.pdf") once the profile PDF is supplied. */
  profilePdf: null as string | null,
};

/**
 * Sample podcast episodes and videos show the layout for review. They are not real.
 * Set NEXT_PUBLIC_SHOW_SAMPLES=false before launch to hide every one of them.
 */
export const SHOW_SAMPLES = process.env.NEXT_PUBLIC_SHOW_SAMPLES !== "false";

export const NAV = [
  {
    label: "Our work", ne: "हाम्रो काम", href: "/our-work",
    blurb: "Research, dialogue and practical support on how government decides and delivers.",
    match: ["/our-work", "/focus"],
    children: [
      ["Focus areas", "/our-work", "The six areas we research and advise on"],
      ["Projects", "/our-work/projects", "Assignments completed and under way"],
      ["Where we work", "/our-work/where-we-work", "Federal, provincial and local work"],
    ],
  },
  {
    label: "Publications", ne: "प्रकाशन", href: "/publications",
    blurb: "Research, briefs and commentary, searchable and filterable.",
    match: ["/publications", "/commentary"],
    children: [
      ["All publications", "/publications", "Everything the Institute has published"],
      ["Reports and briefs", "/publications?type=Working+paper", "Working papers and policy briefs"],
      ["Commentary", "/commentary", "Views and analysis from our people"],
    ],
  },
  {
    label: "Listen and watch", ne: "सुन्नुहोस् र हेर्नुहोस्", href: "/listen",
    blurb: "Conversations with the people who make and apply policy.",
    match: ["/listen", "/podcast", "/videos"],
    children: [["Podcast", "/podcast", "How Nepal Decides"], ["Videos", "/videos", "Short explainers and recorded dialogues"]],
  },
  {
    label: "Events", ne: "कार्यक्रम", href: "/events",
    blurb: "Dialogues and roundtables that bring officials, legislators, business and civil society together.",
    match: ["/events"],
    children: [["Upcoming", "/events#upcoming", "What is planned next"], ["Past events and recordings", "/events#past", "Earlier dialogues and roundtables"]],
  },
  {
    label: "People", ne: "हाम्रो टोली", href: "/people",
    blurb: "Researchers, practitioners and former senior officials.",
    match: ["/people"],
    children: [
      ["Board of directors", "/people#board", "Who governs the Institute"],
      ["Management and research team", "/people#team", "Who does the work"],
      ["Advisers and associates", "/people#advisers", "Who advises us"],
    ],
  },
  {
    label: "About", ne: "हाम्रोबारे", href: "/about",
    blurb: "A not-for-profit policy institute based in Lainchaur, Kathmandu.",
    match: ["/about", "/contact", "/media"],
    children: [
      ["Who we are", "/about", "Our purpose and background"],
      ["How we work", "/about/how-we-work", "Our method and principles"],
      ["Governance and compliance", "/about/governance", "Registration and accountability"],
      ["Partners", "/about/partners", "Clients, funders and research partners"],
      ["Opportunities", "/about/opportunities", "Work with us"],
      ["For media", "/media", "Information for journalists"],
      ["Contact", "/contact", "Email, phone and address"],
    ],
  },
] as const;

export const PARTNERS = [
  ["The Asia Foundation", "Client", "Political economy analysis of child trafficking (2025–26); provincial data needs and policy dialogues (2023)"],
  ["National Democratic Institute", "Client (NED funding)", "Public procurement of National Pride Projects (2023–24)"],
  ["Mercy Corps", "Client", "Weather forecasting capacity and communication, SAAN project (2025)"],
  ["Ministry of Industry, Commerce and Supplies", "Client", "Enterprise growth characteristics study (2022)"],
  ["International Labour Organization", "Funder", "Enterprise growth characteristics study (2022)"],
  ["Swisscontact", "Client", "Agribusiness in Koshi Province (2023)"],
  ["Heifer", "Client", "Bank Sathi guideline for financial inclusion (2024)"],
  ["FACTS Nepal", "Research partner", "Joint venture on provincial data needs (2023)"],
  ["Aadhyanta", "Research partner", "Koshi agribusiness study (2023); Bank Sathi guideline (2024)"],
] as const;

export const EPISODES = [
  { slug: "who-decides-national-pride-project-cost", n: 1, title: "Who decides what a National Pride Project costs?" },
  { slug: "data-provinces-need", n: 2, title: "What data do provinces need to decide well?" },
  { slug: "capital-spending-asar", n: 3, title: "Why does capital spending pile up in Asar?" },
];

export const VIDEOS = [
  { slug: "budget-credibility-three-minutes", title: "Budget credibility in three minutes", series: "Policy in three minutes" },
  { slug: "bank-sathi-farm-gate", title: "Bank Sathi: finance at the farm gate", series: "Policy in three minutes" },
  { slug: "provincial-dialogue-data-karnali", title: "Provincial dialogue on data, Karnali", series: "Institute Dialogues" },
];

export const EVENTS = [
  {
    slug: "provincial-policy-dialogues-2023",
    type: "Policy dialogue",
    year: 2023,
    title: "Provincial policy dialogues on data-driven decision-making",
    place: "Madhesh, Lumbini and Karnali",
    note: "With FACTS Nepal, for The Asia Foundation.",
    project: "provincial-data-needs",
  },
  {
    slug: "janakpur-literature-festival-2023",
    type: "Festival · knowledge partner",
    year: 2023,
    title: "Janakpur Literature Festival 2023",
    place: "Janakpur",
    note: "The Institute took part as knowledge partner.",
    project: null,
  },
];
