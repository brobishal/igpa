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

export const NAV = [
  {
    label: "About", ne: "हाम्रोबारे", href: "/about", image: "/work/09-delegation-group.jpg",
    blurb: "A not-for-profit policy institute based in Lainchaur, Kathmandu.",
    match: ["/about", "/media"],
    children: [
      ["Who we are", "/about", "Our purpose and background"],
      ["How we work", "/about/how-we-work", "Our method and principles"],
      ["Governance and compliance", "/about/governance", "Registration and accountability"],
      ["Partners", "/about/partners", "Clients, funders and research partners"],
      ["Opportunities", "/about/opportunities", "Work with us"],
      ["For media", "/media", "Information for journalists"],
    ],
  },
    {
    label: "Team", ne: "हाम्रो टोली", href: "/team/board-of-directors", image: "/work/12-office-visit.jpg",
    blurb: "Researchers, practitioners and former senior officials.",
    match: ["/team"],
    children: [
      ["Board of directors", "/team/board-of-directors", "Who governs the Institute"],
      ["Advisers and associates", "/team/advisers-and-associates", "Who advises us"],
    ],
  },
  {
    label: "Our work", ne: "हाम्रो काम", href: "/our-work", image: "/work/05-sorting.jpg",
    blurb: "Research, dialogue and practical support on how government decides and delivers.",
    match: ["/our-work", "/focus"],
    children: [
      ["Focus areas", "/our-work", "The six areas we research and advise on"],
      ["Projects", "/our-work/projects", "Assignments completed and under way"],
      ["Where we work", "/our-work/where-we-work", "Federal, provincial and local work"],
    ],
  },
  {
    label: "Publications", ne: "प्रकाशन", href: "/publications", image: "/work/13-budget-presentation.jpg",
    blurb: "Research, briefs and commentary, searchable and filterable.",
    match: ["/publications", "/commentary"],
    children: [
      ["All publications", "/publications", "Everything the Institute has published"],
      ["Reports and briefs", "/publications?type=Working+paper", "Working papers and policy briefs"],
      ["Commentary", "/commentary", "Views and analysis from our team"],
    ],
  },
  {
    label: "Listen and watch", ne: "सुन्नुहोस् र हेर्नुहोस्", href: "/listen", image: "/work/11-data-presentation.jpg",
    blurb: "Conversations with the people who make and apply policy.",
    match: ["/listen", "/podcast", "/videos"],
    children: [["Podcast", "/podcast", "How Nepal Decides"], ["Videos", "/videos", "Short explainers and recorded dialogues"]],
  },
  {
    label: "Events", ne: "कार्यक्रम", href: "/events", image: "/work/16-committee-hall.jpg",
    blurb: "Dialogues and roundtables that bring officials, legislators, business and civil society together.",
    match: ["/events"],
    children: [["Upcoming", "/events#upcoming", "What is planned next"], ["Past events and recordings", "/events#past", "Earlier dialogues and roundtables"]],
  },

] as const;

// Name, relation, work done, logo ("" until we have one).
export const PARTNERS = [
  ["The Asia Foundation", "Client", "Political economy analysis of child trafficking (2025–26); provincial data needs and policy dialogues (2023)", "/partners/asia-foundation.png"],
  ["National Democratic Institute", "Client (NED funding)", "Public procurement of National Pride Projects (2023–24)", "/partners/ndi.png"],
  ["Mercy Corps", "Client", "Weather forecasting capacity and communication, SAAN project (2025)", "/partners/mercy-corps.png"],
  ["Ministry of Industry, Commerce and Supplies", "Client", "Enterprise growth characteristics study (2022)", "/partners/moics.png"],
  ["International Labour Organization", "Funder", "Enterprise growth characteristics study (2022)", "/partners/ilo.png"],
  ["Swisscontact", "Client", "Agribusiness in Koshi Province (2023)", "/partners/swisscontact.png"],
  ["Heifer", "Client", "Bank Sathi guideline for financial inclusion (2024)", "/partners/heifer.svg"],
  ["FACTS Nepal", "Research partner", "Joint venture on provincial data needs (2023)", "/partners/facts-nepal.png"],
  ["Innovate Next Impact Pvt. Ltd.", "Research partner", "Implementing partner of The Asia Foundation under SNGP Phase II", ""],
  ["Aadhyanta", "Research partner", "Koshi agribusiness study (2023); Bank Sathi guideline (2024)", "/partners/aadhyanta.png"],
  ["Federation of Nepalese Chambers of Commerce and Industry", "MSME stakeholder", "Close working links on micro, small and medium enterprises", "/partners/fncci.png"],
] as const;

export const EPISODES: { slug: string; n: number; title: string }[] = [];

export const VIDEOS: { slug: string; title: string; series: string }[] = [];

const REAL_EVENTS = [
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

export const EVENTS = REAL_EVENTS;

// Tgehe Institute's own fieldwork and dialogue photos: file name (in public/work), what it shows.
export const GALLERY = [
  ["19-wrapping", "Two women cutting and packing coloured wrapping at a work table"],
  ["01-packaging-line", "Workers in hair covers packing small items around a long table"],
  ["02-machinery-worker", "A worker in a mask watching a processing machine"],
  ["03-unloading", "A man carrying large sacks from a tractor trailer beside a pond"],
  ["04-banana-harvest", "A man carrying bunches of green bananas on his shoulder"],
  ["05-sorting", "Women sitting on the floor sorting produce in a storeroom"],
  ["06-pickle-making", "Hands filling jars with pickle from a large pan"],
  ["07-tea-boiling", "A person tending a large pan of milk over a stove"],
  ["08-tea-conveyor", "A man feeding tea leaves onto an inclined conveyor"],
  ["10-procurement-presentation", "A presentation on the public procurement of National Pride Projects"],
  ["11-data-presentation", "A man presenting charts on a screen to colleagues"],
  ["13-budget-presentation", "A speaker explaining a table of projects and budgets"],
  ["15-meeting-room", "Participants gathered around a meeting table"],
  ["09-delegation-group", "Eight men standing together in an office"],
  ["14-officials-group", "A group of officials and researchers after a meeting"],
  ["21-team-presentation", "A man presenting a document on a screen to colleagues around a table"],
] as const;
