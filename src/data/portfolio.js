// Single source of truth for all portfolio content.
// Edit text here — components only render this data.

export const profile = {
  name: "Chandan Vishwakarma",
  short: "Chandan",
  role: "Mobile & Web App Developer",
  roles: ["AI-Assisted Full-Stack Developer", "Mobile App Developer", "Web App Developer", "WordPress Developer"],
  location: "Hyderabad, Telangana · IST (UTC+5:30)",
  email: "chickencoder3@gmail.com",
  phone: "+91 9281218383",
  photo: "/img2.png", // hero headshot
  aboutPhoto: "/img3.jpg", // candid photo for About
  resume: "/cv.pdf",
  available: true,
  tagline:
    "I build mobile apps and web apps end-to-end — Flutter apps on the Play Store, React & Next.js platforms, and custom WordPress sites.",
  socials: [
    { label: "GitHub", href: "https://github.com/Developer200010", key: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/chandan-vishwakarma-38ba942bb/", key: "linkedin" },
    { label: "Email", href: "mailto:chickencoder3@gmail.com", key: "mail" },
  ],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  heading: "About Me",
  paragraphs: [
    "I'm a mobile & web app developer who enjoys turning ideas into reliable, real-world products. I work across the stack — React and Next.js on the front, Node.js, Express and MongoDB on the back — and ship cross-platform apps with Flutter and Firebase.",
    "Lately I've been focused on AI-assisted engineering: retrieval-augmented assistants, workflow automation and coding agents that help teams move faster without cutting corners.",
  ],
  stats: [
    { value: 3, suffix: "", label: "Projects shipped" },
    { value: 7, suffix: "", label: "Certifications" },
    { value: 2, suffix: "", label: "Play Store apps" },
  ],
  focus: ["Mobile apps", "Web apps", "WordPress"],
};

// Most recent first. Text taken from LinkedIn — extend `points` with the full descriptions.
export const experience = [
  {
    role: "Software Developer",
    company: "Nexes",
    type: "Full-time",
    period: "Oct 2025 – Oct 2026",
    duration: "1 yr 1 mo",
    location: "Hyderabad, Telangana · On-site",
    points: [],
    skills: ["Software Development"],
  },
  {
    role: "Supply Chain Manager",
    company: "VR Maritime Services Pvt. Ltd.",
    type: "",
    period: "Aug 2023 – Apr 2024",
    duration: "9 mos",
    location: "",
    points: [
      "Managed data entry — used ShipMate software for accurate operational data entry.",
      "Seafarer sourcing — sourced seafarers based on vessel requirements for precise candidate matching.",
    ],
    skills: [],
  },
  {
    role: "Human Resources Specialist",
    company: "CognoticAI LLC",
    type: "",
    period: "Jan 2023 – Jun 2023",
    duration: "6 mos",
    location: "",
    points: [
      "End-to-end recruitment — managed full-cycle hiring aligned with company requirements.",
      "Collaborated with technical teams to screen and evaluate skilled candidates.",
    ],
    skills: [],
  },
];

export const projectCategories = [
  { key: "all", label: "All" },
  { key: "web", label: "Web Apps" },
  { key: "mobile", label: "Mobile Apps" },
  { key: "wordpress", label: "WordPress" },
];

// category: web | mobile | wordpress. image: add a screenshot in public/images and set its path.
export const projects = [
  {
    title: "MeeGrowth",
    kicker: "Business platform",
    category: "web",
    featured: true,
    tech: ["React", "Express", "Node.js", "MongoDB", "GCP"],
    link: "https://meegrowth.com/",
    image: null,
    description:
      "Full-stack business listing platform with subscription onboarding, admin approvals, product & service listings and a social feed — deployed on Google Cloud.",
  },
  {
    title: "Kittu Home Lands",
    kicker: "Real-estate app",
    category: "mobile",
    featured: true,
    tech: ["Flutter", "Dart", "Firebase", "GCP"],
    link: "https://play.google.com/store/apps/details?id=com.homelands",
    store: "play",
    website: "https://kittuhomelands.com/",
    image: null,
    description:
      "Property discovery and selling app that lets buyers explore listings while sellers and agents manage categorised properties. Live on Google Play.",
  },
  {
    title: "BondBee",
    kicker: "Android app",
    category: "mobile",
    featured: true,
    tech: ["Flutter", "Firebase"],
    link: "https://play.google.com/store/apps/details?id=com.nexes.bondbee&hl=en_IN",
    store: "play",
    image: null,
    description: "Mobile app built and published on the Google Play Store.",
  },
  {
    title: "Web-to-Print Platform",
    kicker: "Ordering platform",
    category: "web",
    featured: true,
    tech: ["Next.js", "Dashboard", "Pricing engine"],
    link: "https://cvstore-web-print-browser.vercel.app/",
    image: null,
    description:
      "Multi-division print business platform with an instant price calculator, customer dashboard and production console for orders, proofs and print-ready files.",
  },
  {
    title: "Domia",
    kicker: "Multi-tenant booking",
    category: "web",
    featured: true,
    tech: ["Multi-tenant", "Stripe"],
    link: "https://multi-tenant-site.vercel.app/",
    image: null,
    description: "Multi-tenant direct-booking platform for local stays with Stripe payments.",
  },
  {
    title: "Solène Luxe",
    kicker: "Fashion e-commerce",
    category: "web",
    featured: true,
    tech: ["Next.js", "AI visual search", "Affiliate"],
    link: "https://fashion-site2.vercel.app/",
    image: null,
    description:
      "Curated luxury fashion & affiliate boutique for women, men and kids with AI-powered visual search and an on-site chat assistant.",
  },
  {
    title: "Sospiri",
    kicker: "Restaurant website",
    category: "web",
    tech: ["Responsive UI", "SevenRooms"],
    link: "https://restarantsite.vercel.app/",
    image: null,
    description:
      "Website for a South Italian restaurant & rooftop bar in Singapore — menus, reservations, private dining and gift cards.",
  },
  {
    title: "Western Feed & Pet Supply",
    kicker: "Retail website",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://westerfeedandsupply.vercel.app/",
    image: null,
    description:
      "Site for a family-owned Sacramento pet & livestock supply retailer — online shopping, local delivery, curbside pickup and autoship.",
  },
  {
    title: "Iqbal Foods",
    kicker: "Order-ahead store",
    category: "web",
    tech: ["React", "Vite"],
    link: "https://butchersite2.vercel.app/",
    image: null,
    description: "Order-ahead storefront for a fresh halal meat shop.",
  },
  {
    title: "Maison",
    kicker: "Storefront",
    category: "web",
    tech: ["Next.js"],
    link: "https://maison-db7r.vercel.app/",
    image: null,
    description: "Storefront with curated collection pages.",
  },
  {
    title: "Hekion Source",
    kicker: "WooCommerce store",
    category: "wordpress",
    tech: ["WordPress", "Custom theme", "Shop"],
    link: "https://rotary-palevioletred-frog-97.hostingersite.com/",
    image: null,
    description:
      "WordPress store for research-use peptides with product catalogue and per-lot COA & SDS documentation.",
  },
  {
    title: "Third Eye Films",
    kicker: "Studio website",
    category: "wordpress",
    tech: ["WordPress", "Custom theme"],
    link: "https://kingly-goldenrod-elk-31.hostingersite.com/",
    image: null,
    description:
      "Custom WordPress site for a Helsinki studio producing immersive 360°, VR 180° 3D and fulldome films.",
  },
];

// icon keys map to react-icons/si in Skills.jsx
export const skillGroups = [
  {
    name: "Frontend",
    items: [
      { name: "React", icon: "SiReact", color: "#61DAFB" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "Tailwind", icon: "SiTailwindcss", color: "#38BDF8" },
      { name: "Redux", icon: "SiRedux", color: "#764ABC" },
      { name: "HTML5", icon: "SiHtml5", color: "#E34F26" },
      { name: "CSS3", icon: "SiCss3", color: "#1572B6" },
    ],
  },
  {
    name: "Mobile",
    items: [
      { name: "Flutter", icon: "SiFlutter", color: "#02569B" },
      { name: "Dart", icon: "SiDart", color: "#0175C2" },
      { name: "Android", icon: "SiAndroid", color: "#3DDC84" },
      { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
      { name: "Google Play", icon: "SiGoogleplay", color: "#34A853" },
    ],
  },
  {
    name: "CMS & E-commerce",
    items: [
      { name: "WordPress", icon: "SiWordpress", color: "#21759B" },
      { name: "Shopify", icon: "SiShopify", color: "#7AB55C" },
      { name: "Stripe", icon: "SiStripe", color: "#635BFF" },
    ],
  },
  {
    name: "Backend & Cloud",
    items: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#5FA04E" },
      { name: "Express", icon: "SiExpress", color: "#ffffff" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
      { name: "Google Cloud", icon: "SiGooglecloud", color: "#4285F4" },
      { name: "Vercel", icon: "SiVercel", color: "#ffffff" },
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
    ],
  },
  {
    name: "AI",
    items: [
      { name: "OpenAI", icon: "SiOpenai", color: "#ffffff" },
      { name: "Claude", icon: "SiClaude", color: "#D97757" },
      { name: "Cursor", icon: "Cursor", color: "#ffffff" },
      { name: "Codex", icon: "SiOpenai", color: "#ffffff" },
    ],
  },
];

export const services = [
  {
    title: "Web Development",
    icon: "code",
    description:
      "Responsive, accessible and SEO-friendly web apps with React & Next.js, backed by secure Node.js APIs.",
    points: ["SPA & SSR apps", "REST APIs & auth", "Performance tuning"],
  },
  {
    title: "App Development",
    icon: "mobile",
    description:
      "Cross-platform mobile apps with Flutter and Firebase — one codebase, native feel on Android & iOS.",
    points: ["Flutter & Dart", "Firebase backend", "Store-ready builds"],
  },
  {
    title: "AI Integration",
    icon: "ai",
    description:
      "RAG assistants, LLM features and workflow automation that plug into your existing product.",
    points: ["RAG & chatbots", "Agents & automation", "LLM APIs"],
  },
  {
    title: "WordPress Development",
    icon: "wp",
    description: "Custom-theme WordPress and WooCommerce sites that clients can manage themselves.",
    points: ["Custom themes", "WooCommerce shops", "Speed & SEO"],
  },
];

export const process = [
  { step: "01", title: "Discover", text: "Goals, users and scope — aligned before a line of code." },
  { step: "02", title: "Design", text: "Architecture, data models and UI flows mapped out." },
  { step: "03", title: "Develop", text: "Iterative builds with clean, typed, reviewed code." },
  { step: "04", title: "Test", text: "Cross-device QA, performance and security checks." },
  { step: "05", title: "Deploy", text: "Launch, monitor and keep improving post-release." },
];

export const certificates = [
  { title: "Full-Stack Web Development", issuer: "Internshala", img: "/certificates/1.jpg", link: "https://trainings.internshala.com/s/v/3808951/9b33fee4" },
  { title: "NSDC Certification", issuer: "NSDC · Internshala", img: "/certificates/2.jpg", link: "https://trainings.internshala.com/s/v/3811040/be573287" },
  { title: "DSA Part 1", issuer: "Internshala", img: "/certificates/5.jpg", link: "https://trainings.internshala.com/certificate/preview/dsa-one-fsd-pgc-v4/coc/dashbaord/" },
  { title: "DSA Part 2", issuer: "Internshala", img: "/certificates/6.jpg", link: "https://trainings.internshala.com/certificate/preview/dsa-two-fsd-pgc-v4/coc/dashboard/" },
  { title: "Next.js", issuer: "Udemy", img: "/certificates/3.jpg", link: "https://www.udemy.com/certificate/UC-ae9f78d2-bb95-467c-a195-c1643dc43b0d/" },
  { title: "AI Mastery", issuer: "Udemy", img: "/certificates/4.jpg", link: "https://www.udemy.com/certificate/UC-bac27ff0-3701-44e1-b65e-b38b8344937f/" },
  { title: "JavaScript (Intermediate)", issuer: "HackerRank", img: null, link: "https://www.hackerrank.com/certificates/d56014ef4874" },
];
