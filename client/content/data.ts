// Content for the site, taken from the approved prototype and the page-text document.
// Each list mirrors a content type in the redesign brief (section 5); a CMS can replace this file.

export type Area = { slug: string; name: string; line: string; intro: string; qs: string[]; experts: string[] };
export type Project = {
  slug: string; title: string; area: string; also?: string[]; client: string; period: string; sort: number;
  status: string; image: string; map?: string; where?: string; summary: string; methods: string[];
};
export type Person = {
  slug: string; name: string; role: string; groups: ("board" | "team" | "advisers")[];
  ini: string; areas: string[]; bio: string; photo?: string;
};
export type Publication = {
  slug: string; type: string; title: string; date: string; year: number; authors: string[];
  area: string; also?: string[]; lang: "English" | "Nepali"; summary?: string; image?: string;
  /** Held back from the site until its full text is added. */
  draft?: boolean;
};

export const AREAS: Area[] = [
 {slug:'investment',name:'Investment, Finance and Entrepreneurship',line:'Foreign investment, alternative finance, banking and the enterprises that create jobs.',
  intro:'Growth is the strongest lever against poverty, but it has to come with productivity, jobs, skills and inclusion. We work on foreign direct investment, alternative finance, banking and entrepreneurship, and on strategies that help enterprises start, grow and reach finance.',
  qs:["What stops Nepal's high-potential small firms from growing?","How can finance reach farmers, women entrepreneurs and enterprises outside the Kathmandu Valley?","What would make Nepal a credible destination for long-term foreign investment?"],
  experts:['manoj-paudel','rewat-karki','purushottam-ojha','tapendra-chand']},
 {slug:'technology',name:'Technology, Data and AI',line:'Data for public decisions, digital public infrastructure, AI in government and power for compute.',
  intro:'Technology is changing how governments decide and deliver. We work on data for public decisions, digital public infrastructure, the governance of AI, and what Nepal’s hydropower could mean for computing in the AI era. Our work here began in 2023, with the data needs of provincial governments and the case for data-driven policymaking.',
  qs:['What data do Nepal’s federal, provincial and local governments need, and who should hold it?','How should government use AI, and how should AI itself be governed?','Can Himalayan hydropower become the base for data centres and AI, and what would the law need to change?'],
  experts:['manoj-paudel','sambridh-ghimire','busan-prasain']},
 {slug:'institutions',name:'Institutions, State and Government',line:'Public services, budgets and procurement, and how citizens take part in politics.',
  intro:"We work in three areas: the delivery of services to marginalised communities, budgeting and public financial management, and citizens' participation in political processes. We treat institutional development as central to development itself.",
  qs:['How can public money, from procurement to provincial budgets, be spent more openly?','What data do provincial and local governments need to decide well, and how do they get it?','How does federalism work in practice, across the three tiers of government?'],
  experts:['mahashram-sharma','sambridh-ghimire','vijay-kant-karna','busan-prasain']},
 {slug:'environment',name:'Environment and Sustainable Development',line:'Infrastructure, climate and disaster risk, cities and public–private partnerships.',
  intro:'We study the obstacles to and opportunities for the Sustainable Development Goals, with particular attention to infrastructure: resilience, climate change, disaster risk, conservation, urbanisation, local economic development and public–private partnerships.',
  qs:['How can weather and disaster warnings reach the people who need them in time?','How should Nepal finance and deliver infrastructure through public–private partnerships?',"What does local economic development look like in Nepal's fast-growing cities?"],
  experts:['krishna-paudel','tapendra-chand','manoj-paudel']},
 {slug:'human-development',name:'Human Development, Behaviour and Policy',line:'Health, education, skills and protection, judged by how people actually decide.',
  intro:'We work on capabilities and human capital: health, education, skills, employment and social mobility. Drawing on how people actually make decisions, we assess past, present and proposed policies and recommend interventions that work.',
  qs:['Why do children still end up trafficked or in forced labour, and who has the power to stop it?','What makes education and skills policy deliver jobs?','How can inclusion move from policy text to who is served?'],
  experts:['anuja-upadhyay','nischala-arjal','mahashram-sharma','manisha-gadtaula']},
 {slug:'globalisation',name:'Globalisation, Diplomacy and Strategic Affairs',line:'What a changing world means for a country between two of its largest economies.',
  intro:'Nepal sits between two of the world’s largest economies. We follow global developments and what they mean for Nepal: geo-strategy, security, diplomacy and international relations.',
  qs:["What does a changing balance between India, China and the West mean for Nepal's choices?","How can trade and investment agreements serve Nepal's development?","How should Nepal's foreign policy serve its economy?"],
  experts:['vijay-kant-karna','purushottam-ojha','anuj-tiwari','ajay-khanal']}
];
export const PROJECTS: Project[] = [
 {slug:'bds-seven-municipalities',image:'/work/16-committee-hall.jpg',title:'Improved Local Economic Activities through Business Development Services',area:'environment',also:['investment'],client:'The Asia Foundation (Subnational Governance Programme, Phase II)',period:'2026',sort:2026.5,status:'Business development services plan',where:'Damak, Mithila, Bhimeshwar, Waling, Tansen, Birendranagar and Tikapur',
  summary:'In seven municipalities (Damak, Mithila, Bhimeshwar, Waling, Tansen, Birendranagar and Tikapur), a structured plan that enables local governments to provide business development services to local enterprises: economic development products and technical backstopping to accelerate inclusive local growth. At least 40 percent of participating enterprises are to be led or owned by women, a person from a minority group or a person with a disability.',
  methods:['Business development services plan','Economic development products','Technical backstopping for local governments','Inclusion target: at least 40% women-, minority- or disability-led or owned']},
 {slug:'child-trafficking-pea',image:'/projects/child-trafficking-pea.jpg',title:'Political Economy Analysis of Child Trafficking in Nepal',area:'human-development',client:'The Asia Foundation',period:'2025–26',sort:2026,status:'Fieldwork 28 Oct 2025 – 9 Jan 2026',map:'map-trafficking.png',where:'Sindhupalchowk, Pokhara, Nepalgunj, Kathmandu',
  summary:'A political economy analysis of child trafficking in three areas: the adult entertainment sector, cross-border trafficking and forced child labour. The scope was expanded to six additional key informant interviews in Nepalgunj on cross-border trafficking.',
  methods:['Federal-level interviews','Transcription, translation, coding and analysis','Stakeholder validation','Final report with stakeholder mapping and targeted recommendations']},
 {slug:'weather-forecasting-pea',image:'/projects/weather-forecasting-pea.jpg',title:'Political Economy Analysis of Weather Forecasting Capacity and Communication in Nepal',area:'environment',client:'Mercy Corps (SAAN project)',period:'2025',sort:2025,status:'Completed',
  summary:"An assessment of the political, institutional and financial barriers facing Nepal's National Hydrological and Meteorological Services. The findings were framed to inform strategic planning, reform and partnerships for weather forecasting and its communication.",
  methods:['Investment in early warning','Cost–benefit analysis','External dependencies','Institutional power dynamics']},
 {slug:'bank-sathi-guideline',image:'/projects/bank-sathi-guideline.jpg',title:'Guideline of Bank Sathi for Financial Inclusion in Nepal',area:'investment',client:'Heifer, with Aadhyanta',period:'2024',sort:2024,status:'Completed',
  summary:'A single, consolidated guideline for Bank Sathi, the field agents who help farmers open bank accounts, prepare loan applications and documentation, and access financial services despite legal and institutional hurdles. It sets out a common framework for activities, training and selection criteria.',
  methods:['Open bank accounts','Prepare loan applications and documentation','Access financial services']},
 {slug:'national-pride-procurement',image:'/projects/national-pride-procurement.jpg',title:'Examining the Public Procurement Process of National Pride Projects',area:'institutions',client:'National Democratic Institute (NED funding)',period:'Dec 2023 – Oct 2024',sort:2024.5,status:'Completed',
  summary:"An examination of transparency and accountability in the public procurement of Nepal's National Pride Projects, and of the importance of open contracting for public expenditure. Findings were taken to high-level stakeholders and key ministries to press for reform.",
  methods:['Public expenditure tracking survey','Political economy analysis','Policy-level review']},
 {slug:'municipal-economic-development-strategies',image:'/work/12-office-visit.jpg',title:'Municipal Economic Development Strategies',area:'environment',also:['investment'],client:'Biratnagar Metropolitan City and Siddharthanagar Municipality',period:'2021–22',sort:2021.5,status:'Completed',where:'Biratnagar and Siddharthanagar',
  summary:'Economic development strategies for two cities, built on a participatory appraisal of competitive advantage (PACA) and an analysis of locational factors, with local stakeholder consultations.',
  methods:['Participatory appraisal of competitive advantage (PACA)','Analysis of locational factors','Local stakeholder consultations']},
 {slug:'koshi-agribusiness',image:'/projects/koshi-agribusiness.jpg',title:'Investigation of the Agribusiness Sector in Koshi Province',area:'investment',client:'Swisscontact, with Aadhyanta',period:'2023',sort:2023,status:'Completed',map:'map-koshi.png',where:'Koshi Province',
  summary:'A study of the value chains of four products (maize, dairy, cardamom and processed vegetables) to identify policy and financing issues facing agribusiness. Interviews with more than 20 past participants assessed the effectiveness of business development services.',
  methods:['Literature review','Key informant interviews','Focus group discussions with associations and cooperatives']},
 {slug:'provincial-data-needs',image:'/projects/provincial-data-needs.jpg',title:'Provincial Data Needs and Policy Dialogues',area:'institutions',also:['technology'],client:'The Asia Foundation, with FACTS Nepal',period:'2023',sort:2023.5,status:'Completed',map:'map-provinces.png',where:'Madhesh, Lumbini, Karnali',
  summary:'With FACTS Nepal, the Institute assessed the data needs of the provincial governments of Madhesh, Lumbini and Karnali. A series of provincial policy dialogues, informed by computer-assisted telephone interviewing (CATI), then brought stakeholders together on the role of data in policymaking.',
  methods:['Data needs assessment','CATI survey','Provincial policy dialogues','Policy briefs and provincial position papers']},
 {slug:'enterprise-growth',image:'/projects/enterprise-growth.jpg',title:'A Study on Enterprise Growth Characteristics in Nepal',area:'investment',client:'Ministry of Industry, Commerce and Supplies; ILO funding',period:'2022',sort:2022,status:'Completed',map:'map-corridors.png',where:'Koshi, Siddhartha and Mahendra highway corridors',
  summary:'A study of the challenges facing high-growth-potential MSMEs, to help the Ministry confirm or adjust its entrepreneurship and MSME policies and programmes. The Institute surveyed more than 425 enterprises on three transport corridors.',
  methods:['Enterprise survey (425+)','Three corridors: Koshi, Siddhartha, Mahendra highways']}
];
export const PEOPLE: Person[] = [
 {slug:'manoj-paudel',name:'Manoj Paudel',role:'Chairman',groups:['board','team'],ini:'MP',photo:'/people/manoj-paudel-headshot-v2.jpg',areas:['investment','environment'],bio:'Economist (MSc, London School of Economics). Founder and Executive Chair, Aadhyanta Fund Management. Has advised Ministers, MPs, the Prime Minister’s Office, the Investment Board Nepal and the industry and infrastructure ministries. Co-founder of Innovate Next Impact, The Asia Foundation’s implementing partner under SNGP Phase II. Former visiting faculty in international economics, Kathmandu University. Prepared Siddharthanagar Municipality’s economic development strategy and has worked with the Pokhara, Janakpurdham and Butwal city governments.'},
 {slug:'sambridh-ghimire',name:'Sambridh Ghimire',role:'Research Director',groups:['board','team'],ini:'SG',photo:'/people/sambridh-ghimire.jpg',areas:['institutions'],bio:'Lawyer and governance specialist (BA LLB, National Law School of India University); formerly governance adviser in the Office of the Chief Minister, West Bengal. Former Principal Associate at the Indian Political Action Committee (I-PAC), delivering two flagship governance reforms in West Bengal. Prepared Biratnagar Metropolitan City’s economic development strategy; columnist.'},
 {slug:'anuj-tiwari',name:'Dr Anuj Tiwari',role:'Director',groups:['board'],ini:'AT',photo:'/people/anuj-tiwari.jpg',areas:['globalisation'],bio:'PhD in International Relations. Works on leadership, entrepreneurship, human rights and migration policy.'},
 {slug:'tapendra-chand',name:'Tapendra Chand',role:'Executive Director',groups:['board','team'],ini:'TC',photo:'/people/tapendra-chand-headshot.jpg',areas:['investment','environment'],bio:'Renewable energy and PPP specialist (MSc Energy Systems, FH Aachen). Managed solar and hydropower projects at the Investment Board Nepal (2018–24) and now supports it as a PwC solar expert. Chair, Janaki Energy.'},
 {slug:'nischal-bhandari',name:'Nischal Singh Bhandari',role:'Director',groups:['board'],ini:'NB',photo:'/people/nischal-bhandari-headshot.jpg',areas:[],bio:'Partnerships and communications specialist in strategic communication, stakeholder engagement and ESG. Has advised the Investment Board Nepal and the infrastructure ministry on recent policy reforms.'},
 {slug:'manasvi-koirala',name:'Manasvi Koirala',role:'Director',groups:['board'],ini:'MK',photo:'/people/manasvi-koirala-headshot-v2.jpg',areas:[],bio:'Lawyer (BA LLB, WB National University of Juridical Sciences) advising on foreign investment, energy and corporate law.'},
 {slug:'sarita-adhikari',name:'Sarita Adhikari',role:'Head of Finance and Administration',groups:['team'],ini:'SA',areas:[],bio:'Qualified Chartered Accountant (ICAN), sixth in Nepal in CAP-I (2018). Five years in NFRS financial reporting, audit and financial controls, including bank and insurance audits at SAR Associates.'},
 {slug:'manisha-gadtaula',name:'Manisha Gadtaula',role:'Researcher',groups:['team'],ini:'MG',areas:['human-development'],bio:'Economist (MA Economics, Tribhuvan University). Former research assistant at the Policy Research Institute (2022–23) and counsellor at the Federation of Women Entrepreneurs’ Associations of Nepal; teaches economics.'},
 {slug:'rewat-karki',name:'Dr Rewat Bahadur Karki',role:'Adviser, economic and financial policy',groups:['advisers'],ini:'RK',areas:['investment'],bio:'Economist; former Chairman of Rastriya Banijya Bank and the Securities Board of Nepal. Consultant to the World Bank, ADB and UNDP; author on growth, poverty reduction and financial-sector development.'},
 {slug:'mahashram-sharma',name:'Dr Mahashram Sharma',role:'Adviser, public administration and education',groups:['advisers'],ini:'MS',areas:['institutions','human-development'],bio:'Former Secretary, Government of Nepal, at the Office of the Prime Minister and Council of Ministers. Chaired the National Examination Board (2022–26) and the Citizen Investment Trust (2016–18).'},
 {slug:'vijay-kant-karna',name:'Vijay Kant Karna',role:'Adviser, diplomacy and federalism',groups:['advisers'],ini:'VK',areas:['globalisation','institutions'],bio:'Former Ambassador of Nepal to Denmark. Executive Chairperson of the Centre for Social Inclusion and Federalism (CESIF); commentator on foreign policy, federalism and India–Nepal relations.'},
 {slug:'purushottam-ojha',name:'Purushottam Ojha',role:'Adviser, trade policy',groups:['advisers'],ini:'PO',areas:['investment','globalisation'],bio:'Former Secretary, Government of Nepal. Shaped Trade Policy 2009 and the Nepal Trade Integration Strategy 2010, and led trade negotiations with India, Bangladesh, China and the United States.'},
 {slug:'anuja-upadhyay',name:'Anuja Upadhyay',role:'Adviser, gender equality and social inclusion',groups:['advisers'],ini:'AU',areas:['human-development'],bio:'Social scientist with over 20 years in international development across South Asia, building inclusion into programme design, research and advocacy, including on trafficking and disaster recovery.'},
 {slug:'krishna-paudel',name:'Dr Krishna Prasad Paudel',role:'Adviser, agriculture and natural resources',groups:['advisers'],ini:'KP',areas:['environment'],bio:'Agricultural policy analyst and co-founder of ForestAction Nepal, with over 25 years in community-based natural resource management and food security. PhD, University of Reading.'},
 {slug:'ajay-khanal',name:'Dr Ajay Bhadra Khanal',role:'Adviser, research',groups:['advisers'],ini:'AK',areas:['globalisation'],bio:'Former editor of The Himalayan Times, programme adviser at The Asia Foundation and research director at CESIF; over 20 years as a journalist on politics and development. PhD, Emory University.'},
 {slug:'nischala-arjal',name:'Nischala Arjal',role:'Adviser, law, human rights and gender justice',groups:['advisers'],ini:'NA',areas:['human-development'],bio:'Lawyer (LLM, Public International Law). Has worked with the Max Planck Foundation for International Peace and the Rule of Law, Kathmandu School of Law and FORUM-ASIA on rights and migration policy.'},
 {slug:'prashant-aryal',name:'Prashant Aryal',role:'Adviser, communications and engagement',groups:['advisers'],ini:'PA',areas:[],bio:'Former Editor-in-Chief of Kantipur Television Network and Nepal Magazine (2008–18); founding editor-in-chief of Galaxy 4K TV. Govinda Biyogi Journalism Award (2017).'},
 {slug:'busan-prasain',name:'Busan PKD Prasain',role:'Associate, public policy and governance',groups:['advisers'],ini:'BP',areas:['institutions'],bio:'Public policy specialist (MPP, Blavatnik School of Government, Oxford). Former Senior Program Manager at the National Democratic Institute (2023–25); co-founder of the Daayitwa Fellowship.'}
];
const ENTRIES: Publication[] = [
 {slug:'data-driven-policymaking',image:'/projects/data-driven-policymaking.jpg',type:'Commentary',draft:true,title:'Data-driven policymaking in Nepal can make a positive impact. How can it be promoted then?',date:'13 March 2023',year:2023,authors:[],area:'institutions',also:['technology'],lang:'English'},
 {slug:'idea-of-elections',type:'Commentary',draft:true,title:'The Idea of Elections',date:'20 March 2023',year:2023,authors:[],area:'institutions',lang:'English'},
 {slug:'rule-of-law',type:'Commentary',draft:true,title:'Ideals of the rule of law',date:'20 March 2023',year:2023,authors:[],area:'institutions',lang:'English'},
 {slug:'kalpanik-loktantra',type:'Commentary',draft:true,title:'काल्पनिक लोकतन्त्रको वास्तविकता',date:'20 March 2023',year:2023,authors:[],area:'institutions',lang:'Nepali'},
 {slug:'nrns-nepali-at-heart',type:'Commentary',draft:true,title:'NRNs might have left the country but they remain Nepali at heart',date:'20 March 2023',year:2023,authors:[],area:'globalisation',lang:'English'},
 {slug:'political-deja-vu',type:'Commentary',draft:true,title:'A case of political déjà vu',date:'17 March 2023',year:2023,authors:[],area:'institutions',lang:'English'},
 {slug:'adhyadesh',type:'Commentary',draft:true,title:'अध्यादेश अर्थात् लोकतन्त्रको उपहास',date:'13 March 2023',year:2023,authors:[],area:'institutions',lang:'Nepali'}
];
/** Only finished pieces appear on the site. Remove `draft` once the text is in. */
export const PUBS = ENTRIES.filter((p) => !p.draft);

/** Talks by team members. They are not Institute publications, so they show on the person's page only. */
export const PRESENTATIONS: { person: string; citation: string }[] = [
 { person: 'manoj-paudel', citation: 'Paudel, M. (2025). Beyond Formulation: Forging Budget Credibility Through Implementation Excellence in Nepal. Presentation, Kathmandu, 2 June 2025.' },
];
