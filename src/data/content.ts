/* ============================================================
   SINGLE SOURCE OF TRUTH — all portfolio content lives here.
   Edit this file to update the site. No component changes needed.
   ============================================================ */

export const profile = {
  name: "Soulaiman El Boti",
  role: "Full Stack Developer",
  location: "Morocco",
  available: true,
  tagline: "Building reliable products with clean code and thoughtful UI.",
  summary:
    "I design and build modern web applications with React on the front end and Spring Boot, Java, and PostgreSQL on the back. From a production HVAC site to a full industrial risk-management platform, my focus is clean architecture, maintainable code, and a smooth experience from database to pixel.",
  email: "soulaimanelboti@gmail.com",
  phoneDisplay: "+212 684 905 776",
  whatsapp: "https://wa.me/212684905776",
  cvPdf: "/docs/soulaiman-el-boti-stage-pfe.pdf",
  image: "/profile.jpg",
} as const;

export const socials = [
  { label: "GitHub", icon: "github", href: "https://github.com/soulaiman125" },
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D9%86-%D8%A7%D9%84%D8%A8%D9%88%D8%B7%D9%8A-a198a328b",
  },
  {
    label: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/elboti_soulaiman",
  },
  {
    label: "Facebook",
    icon: "facebook",
    href: "https://www.facebook.com/share/18Cm4eVfUH",
  },
  { label: "WhatsApp", icon: "whatsapp", href: "https://wa.me/212684905776" },
] as const;



/* What recruiters scan first — concrete, outcome-focused capabilities. */
export const capabilities = [
  {
    icon: "layers",
    title: "Full-Stack Web Apps",
    text: "Design and develop complete applications end to end — frontend, backend, and database.",
  },
  {
    icon: "server",
    title: "Scalable REST APIs",
    text: "Build secure, well-structured REST APIs with Spring Boot, Node.js & Express.",
  },
  {
    icon: "shield",
    title: "Auth & Security",
    text: "Implement authentication and role-based authorization for protected systems.",
  },
  {
    icon: "database",
    title: "SQL & NoSQL Data",
    text: "Design and manage relational (PostgreSQL, MySQL) and NoSQL (MongoDB) databases.",
  },
  {
    icon: "layout",
    title: "Modern Responsive UI",
    text: "Craft fast, accessible interfaces with React, Angular & responsive design.",
  },
  {
    icon: "code",
    title: "Python & Automation",
    text: "Process, analyze and manage data and automate backend workflows with Python.",
  },
  {
    icon: "wrench",
    title: "DevOps & Tooling",
    text: "Containerize and ship with Docker, Git, Maven, Postman & Vite.",
  },
  {
    icon: "spark",
    title: "Full Lifecycle",
    text: "Work across the whole SDLC — from architecture to deploying production-ready apps.",
  },
] as const;

/* Complete, grouped tech stack with proficiency — powers the Tech Stack section. */
export type TechItem = { name: string; level: number };
export type TechGroup = {
  group: string;
  icon: string;
  grad: "frontend" | "backend" | "database" | "tools";
  blurb: string;
  items: TechItem[];
};

export const techStack: TechGroup[] = [
  {
    group: "Frontend",
    icon: "layout",
    grad: "frontend",
    blurb: "Modern, responsive interfaces.",
    items: [
      { name: "React.js", level: 88 },
      { name: "Angular", level: 78 },
      { name: "JavaScript", level: 90 },
      { name: "HTML5", level: 94 },
      { name: "CSS3", level: 92 },
    ],
  },
  {
    group: "Backend",
    icon: "server",
    grad: "backend",
    blurb: "APIs and services that scale.",
    items: [
      { name: "Java", level: 85 },
      { name: "Spring Boot", level: 82 },
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: "Python", level: 78 },
    ],
  },
  {
    group: "Database",
    icon: "database",
    grad: "database",
    blurb: "Relational & NoSQL data design.",
    items: [
      { name: "PostgreSQL", level: 82 },
      { name: "MySQL", level: 84 },
      { name: "MongoDB", level: 76 },
      { name: "NoSQL", level: 74 },
    ],
  },
  {
    group: "Tools",
    icon: "wrench",
    grad: "tools",
    blurb: "Build, test, ship & automate.",
    items: [
      { name: "Git", level: 86 },
      { name: "GitHub", level: 86 },
      { name: "Docker", level: 74 },
      { name: "Maven", level: 80 },
      { name: "Postman", level: 85 },
      { name: "Vite", level: 82 },
    ],
  },
];

/* Headline stack — shown as a strip in the hero for instant recognition. */
export const coreStack = [
  "React",
  "Angular",
  "Spring Boot",
  "Java",
  "Node.js",
  "Express",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Docker",
] as const;

export type TimelineEntry = {
  title: string;
  org?: string;
  note?: string;
};

export const timeline: TimelineEntry[] = [
  {
    title: "Third-year University Studies",
    org: "Abdelmalek Essaadi University",
    note: "Deepening software engineering, architecture, and systems thinking.",
  },
  {
    title: "Diploma in IT",
    note: "Programming foundations, databases, and web development.",
  },
  {
    title: "Diploma in Thermal Engineering",
    note: "Applied problem solving and technical systems analysis.",
  },
  {
    title: "Diploma in Physical & Sports Education",
    note: "Discipline, leadership, and teamwork under pressure.",
  },
  {
    title: "Baccalaureate in Physical Sciences",
    note: "Strong analytical and mathematical groundwork.",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  image: string;
};

export const certificates: Certificate[] = [
  {
    title: "English Certificate (B2)",
    issuer: "Language Proficiency",
    image: "/certificates/english-certificate-b2.png",
  },
  {
    title: "Artificial Intelligence",
    issuer: "Professional Program",
    image: "/certificates/ai-certificate.jpeg",
  },
  {
    title: "Data Analysis",
    issuer: "Professional Program",
    image: "/certificates/data-analysis-certificate.jpeg",
  },
  {
    title: "IT Certificate",
    issuer: "Information Technology",
    image: "/certificates/it-certificate.jpeg",
  },
  {
    title: "Digital Marketing",
    issuer: "Professional Program",
    image: "/certificates/digital-marketing-certificate.png",
  },
  {
    title: "Graphic Design",
    issuer: "Creative Program",
    image: "/certificates/graphic-design-certificate.png",
  },
  {
    title: "Workshops Program",
    issuer: "Continuous Learning",
    image: "/certificates/workshop-program-certificate.png",
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  repo?: string;
  demo?: string;
  gallery?: { image: string; label: string }[];
};

export const projects: Project[] = [
  {
    title: "EL HACHEMY PARFUM 46",
    category: "Perfume boutique",
    description: "Explore fragrances in French, Arabic or English, build a selection and send an inquiry on WhatsApp.",
    image: "/projects/parfum.jpg",
    gallery: [
      { image: "/projects/parfum.jpg", label: "Storefront" },
      { image: "/projects/catalogue.jpg", label: "Fragrance catalogue" },
      { image: "/projects/bottle.jpg", label: "Product details" },
    ],
  },
  {
    title: "AI Business OS",
    category: "Business software",
    description: "Manage customer relationships, prepare quotes and track invoices and payments across multiple companies.",
    image: "/projects/business.jpg",
    demo: "https://ai-business-os-web-two.vercel.app/",
  },
  {
    title: "SmartInvoice Pro",
    category: "Business software",
    description: "Manage clients, send PDF invoices and track payments from one dashboard.",
    image: "/projects/smart-invoice-pro-blush.jpg",
    repo: "SmartInvoicePro",
    demo: "https://smart-invoice-pro-blush.vercel.app/",
  },
  {
    title: "JUMANMODE",
    category: "E-commerce",
    description: "Explore handcrafted Moroccan bags through a photo-led collection and shopping cart.",
    image: "/projects/jumanmode.jpg",
    repo: "JUMANMODE",
    demo: "https://jumanmode.vercel.app/",
  },
  {
    title: "Pixel Adventure",
    category: "Browser game",
    description: "Choose a hero and jump through 30 levels in a pixel-art platformer.",
    image: "/projects/pixel-adventure-phi.jpg",
    repo: "pixel-adventure",
    demo: "https://pixel-adventure-phi.vercel.app/",
  },
  {
    title: "EL BOTI CLIM",
    category: "Industrial services",
    description: "Browse HVAC installations in Tangier and request a quote for cooling or ventilation work.",
    image: "/projects/el-boti-clim.jpg",
    repo: "el-boti-clim",
    demo: "https://el-boti-clim.vercel.app/",
  },
  {
    title: "AI Recruitment Platform",
    category: "Recruiting",
    description: "Compare résumés with job requirements and review AI-assisted match scores alongside applications.",
    image: "/projects/hire.jpg",
    repo: "ai-recruitment-platform",
  },
  {
    title: "Chahd Kids",
    category: "E-commerce",
    description: "An Arabic storefront for baby essentials with favorites, a shopping cart and WhatsApp inquiries.",
    image: "/projects/chahd.jpg",
    repo: "chahd.kids",
  },
  {
    title: "Student Manager",
    category: "Education",
    description: "Add and update student records, including enrollment IDs, contact details and study programs.",
    image: "/projects/school.jpg",
    repo: "ProjectItergrationJS",
  },
  {
    title: "Industrial Risk Management System",
    category: "Final-year project",
    description: "Assess industrial hazards, log incidents and monitor safety alerts with role-based dashboards.",
    image: "/projects/risk.jpg",
  },
];

export const metrics = [
  { value: projects.length, suffix: "", label: "Real-World Projects" },
  { value: 7, suffix: "", label: "Certifications" },
  { value: 10, suffix: "+", label: "Technologies Used" },
  { value: 5, suffix: "", label: "Languages Spoken" },
] as const;

export type Language = {
  name: string;
  level: string;
  value: number;
  flag: string;
};

export const languages: Language[] = [
  { name: "Arabic", level: "Native", value: 100, flag: "🇲🇦" },
  { name: "English", level: "B2 · Upper-Intermediate", value: 75, flag: "🇬🇧" },
  { name: "French", level: "A2 · Elementary", value: 50, flag: "🇫🇷" },
  { name: "Japanese", level: "Basic", value: 25, flag: "🇯🇵" },
  { name: "Turkish", level: "Basic", value: 25, flag: "🇹🇷" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "certificates", label: "Certificates" },
  { id: "projects", label: "Projects" },
  { id: "languages", label: "Languages" },
  { id: "contact", label: "Contact" },
];
