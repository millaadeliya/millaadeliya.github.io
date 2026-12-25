// Semua isi website ada di file ini. Edit di sini saja, lalu Commit.
// Tanggal memakai format "YYYY-MM". end: null berarti masih berjalan.

const PROFILE = {
  name: "Milla Adeliya",
  headline: "Statistics student at ITS, working in data analysis, statistical modeling and research.",
  now: "Quality Assurance Analyst Intern at PT PAL Indonesia",
  email: "milladeliya@gmail.com",
  linkedin: "https://www.linkedin.com/in/millaadeliya",
  github: "https://github.com/millaadeliya",
  // Foto: simpan di folder img, pakai latar transparan (.webp atau .png). Kosong = taman data tampil di sana.
  photo: "img/milla.webp",
  // CV: isi misalnya "cv-milla.pdf". Selama masih "", tombol Resume tidak ditampilkan.
  resume: "",
};

const CATEGORIES = {
  data: "Data and quality",
  admin: "Administration",
  events: "Events and programs",
  outreach: "Media and outreach",
};

const FACTS = [
  { value: "1,000+", label: "PKM proposals tracked in the Kesatria Sepuluh Nopember database" },
  { value: "100+", label: "Economic Census forms screened and reviewed with BPS East Java" },
  { value: "50+", label: "tenants covered by the census survey at Tunjungan Plaza" },
  { value: "5+", label: "statistical infographics developed for BPS East Java" },
];

// art: gambar kartu (paddy, heart, basket, coupon, clusters, shock, forecast, queue).
// repo: isi dengan link repository, contoh "https://github.com/millaadeliya/paddy-yield".
// Selama masih "", link tidak ditampilkan.
const PROJECTS = [
  {
    title: "Paddy yield prediction", art: "paddy",
    summary: "Predicts paddy yield in kilograms from cultivation data, keeping only predictors that apply in Indonesia. SHAP explains what drives each prediction.",
    topic: "Machine learning", team: true,
    methods: ["LightGBM", "Deep Kernel Learning", "TabM", "TabDPT", "PCA", "SHAP"], tools: ["Python"], repo: "",
  },
  {
    title: "Heart attack risk classification", art: "heart",
    summary: "Compares six classification models for heart attack risk after Boruta feature selection, presented in an interactive dashboard.",
    topic: "Machine learning", team: true,
    methods: ["Classification", "Boruta"], tools: ["R Shiny"], repo: "",
  },
  {
    title: "Grocery basket recommendation", art: "basket",
    summary: "Combines association rules with multi-label classifiers to recommend the next item for a grocery basket.",
    topic: "Customer analytics", team: false,
    methods: ["Apriori", "Random Forest", "XGBoost"], tools: ["R Shiny"], repo: "",
  },
  {
    title: "Grocery campaigns and coupons", art: "coupon",
    summary: "Studies how 2,469 households respond to campaigns and coupons, using transaction and demographic data.",
    topic: "Customer analytics", team: false,
    methods: ["Statistical data analysis"], tools: ["Python"], repo: "",
  },
  {
    title: "Online shopper purchasing intention", art: "clusters",
    summary: "Segments online store visitors and classifies which sessions are likely to end in a purchase.",
    topic: "Customer analytics", team: true,
    methods: ["PCA", "K-Means", "LDA", "Logistic Regression"], tools: ["Python"], repo: "",
  },
  {
    title: "INDF share price and COVID-19", art: "shock",
    summary: "Measures the effect of the pandemic on Indofood's monthly share price with an intervention model.",
    topic: "Time series", team: false,
    methods: ["ARIMA", "Intervention analysis"], tools: ["Python"], repo: "",
  },
  {
    title: "ASII share price forecasting", art: "forecast",
    summary: "Forecasts Astra's weekly share price from 2016 onward, accounting for the pandemic as an intervention.",
    topic: "Time series", team: false,
    methods: ["Intervention analysis"], tools: ["Python"], repo: "",
  },
  {
    title: "Photo studio queue simulation", art: "queue",
    summary: "Simulates customer queues at Photocandy Studio, Plaza Surabaya, to study how the service performs.",
    topic: "Simulation", team: false,
    methods: ["Queue simulation", "Distribution fitting"], tools: ["ExtendSim", "EasyFit"], repo: "",
  },
];

const ROLES = [
  { org: "PT PAL Indonesia", role: "Quality Assurance Analyst Intern", cat: "data", start: "2026-12", end: null, points: [] },
  { org: "Kesatria Sepuluh Nopember", role: "Head Administrator Database", cat: "data", start: "2026-11", end: null, points: ["Leads the team database for the PKM student research program."] },
  { org: "CSSMoRA ITS", role: "Secretary, Boarding School Development and Community Service", cat: "admin", start: "2026-10", end: null, points: ["Coordinates the preparation of 4+ work program proposals.", "Manages department correspondence and meeting minutes."] },
  { org: "BPS East Java", role: "Research Analyst", cat: "data", start: "2026-07", end: "2026-08", points: ["Screened and reviewed 100+ Economic Census forms for quality and completeness.", "Surveyed 50+ tenants at Tunjungan Plaza as part of the census team.", "Developed 5+ statistical infographics on economic and regional topics."] },
  { org: "Alpha Academy", role: "Business Development", cat: "outreach", start: "2026-05", end: "2026-11", points: ["Analyzed target markets and visualized high, medium and low priority segments.", "Turned the analysis into outreach priorities."] },
  { org: "BPS East Java", role: "Statistics Agent, Pojok Statistik ITS", cat: "data", start: "2026-02", end: null, points: ["Helps organize statistics workshops for 75+ participants.", "Hosts and moderates workshops by BPS East Java and Pojok Statistik ITS."] },
  { org: "UKM Penalaran ITS", role: "Secretary of Nalarfest 2026", cat: "admin", start: "2026-01", end: "2026-11", points: ["Ran administration for 100+ committee members across 9 divisions.", "Handled sponsorship documents with 3+ external partners."] },
  { org: "GDG on Campus PACE ITS", role: "Executive Secretary", cat: "admin", start: "2026-01", end: "2026-09", points: ["Managed administration for a community of 1,000+ members across 4 learning paths.", "Set standard procedures for administrative work."] },
  { org: "Kesatria Sepuluh Nopember", role: "Administrator Database", cat: "data", start: "2025-12", end: "2026-11", points: ["Maintained PKM databases tracking 1,000+ proposals.", "Reviewed proposals and monitored teams across 10 PKM fields."] },
  { org: "IEEEBIG 2026", role: "Manager, Media Production and Marketing", cat: "outreach", start: "2025-11", end: "2026-05", points: ["Led 5 media production staff.", "Published 25+ content pieces, contributing to 400+ new followers on Instagram and TikTok."] },
  { org: "CSSMoRA ITS", role: "Personnel Staff", cat: "admin", start: "2025-10", end: "2026-10", points: ["Ran SALAM, a feedback platform for 100+ active members."] },
  { org: "Ramadhan di Kampus ITS", role: "Staff, Kajian Inspiratif", cat: "events", start: "2025-10", end: "2026-04", points: ["Helped plan and run 6+ events for 200+ participants.", "Hosted one session as master of ceremony."] },
  { org: "Critenous", role: "Administrative Office Specialist", cat: "admin", start: "2025-09", end: "2026-01", points: ["Handled data entry, verification and digital records in a remote team."] },
  { org: "IKAMALA ITS", role: "Secretary General", cat: "admin", start: "2025-08", end: "2026-08", points: ["Built a central database of incoming students from the 2026 cohort.", "Coordinated administration across all divisions."] },
  { org: "Kesatria Sepuluh Nopember", role: "PKM program support", cat: "data", start: "2025-06", end: "2025-12", points: ["Supported database management, proposal reviews and progress monitoring.", "Prepared monthly reports on program activity."] },
  { org: "Pekan Raya Statistika ITS", role: "Liaison Officer", cat: "events", start: "2025-06", end: "2025-09", points: ["Coordinated 120+ participants with the organizing committee."] },
  { org: "IEEE ITS Student Branch", role: "Staff, Insight and Training", cat: "events", start: "2025-05", end: "2026-04", points: ["Helped organize CompQuest, a competition and talkshow with 50+ participants.", "Researched and coordinated two invited speakers."] },
  { org: "UKM Penalaran ITS", role: "Secretary of Nalarfest 2025", cat: "admin", start: "2025-02", end: "2026-01", points: ["Processed 100+ official documents for an event with 300+ participants.", "Wrote the administrative procedures used by the committee."] },
  { org: "JMMI ITS", role: "Staff, Creative Islamic Event", cat: "events", start: "2025-02", end: "2025-12", points: ["Program secretary for Milad JMMI x Career Talk, with 1,000+ participants.", "Helped secure 3+ sponsorship partners."] },
  { org: "Ini Lho ITS! x IKAMALA", role: "Secretary", cat: "admin", start: "2024-12", end: "2025-12", points: ["Managed outreach documents for 20+ high schools."] },
];

// Organisasi yang masuk kelompok "Companies and institutions" di timeline. Sisanya masuk "Campus organizations".
const COMPANIES = ["PT PAL Indonesia", "BPS East Java", "Alpha Academy", "Critenous"];

const AWARDS = [
  { place: "1st", title: "Futuristic GFT 2026 Scientific Writing Competition" },
  { place: "2nd", title: "English Mockup Storytelling Competition, Viva Voce" },
  { place: "2nd", title: "Campus Mosque Program Innovation Competition, religious field" },
  { place: "3rd", title: "Popular Article, Statistics Data Camp 2026" },
  { place: "3rd", title: "Essay Competition" },
];

const EDUCATION = [
  { title: "Statistics, Institut Teknologi Sepuluh Nopember", note: "August 2024 to December 2027 (expected)", start: "2024-08" },
];
const CERTIFICATIONS = [
  "Student Entrepreneurship Skills Training 2024",
  "SMA Double Track Skills Training, Computer Operator",
  "Student Management Skills Training (LKMM Pra-TD)",
];
const LANGUAGES = ["Indonesian, native", "English, limited working proficiency"];
