export type IconKey =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "html5"
  | "css3"
  | "tailwindcss"
  | "mui"
  | "bootstrap"
  | "redux"
  | "nodejs"
  | "express"
  | "python"
  | "fastapi"
  | "restapi"
  | "mongodb"
  | "mysql"
  | "postgresql"
  | "playwright"
  | "selenium"
  | "jest"
  | "testinglibrary"
  | "manualtesting"
  | "debugging"
  | "git"
  | "github"
  | "figma"
  | "docker"
  | "ai"
  | "rag"
  | "chatgpt"
  | "claudecode"
  | "copilot"
  | "cursor"
  | "gemini"
  | "grok"
  | "stitch"
  | "napkin"
  | "antigravity"
  | "codex"
  | "googleflow"
  | "anthropic"
  | "perplexity"
  | "serpapi"
  | "android"
  | "ios"
  | "instagram"
  | "snapchat"
  | "youtube";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface TechTickerItem {
  name: string;
  icon: IconKey;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: { name: string; icon: IconKey }[];
  confidentialityNote?: string;
}

export interface RagStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  description: string;
  details: string[];
  tech: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  purpose: string;
  contribution: string[];
  stack: { name: string; icon: IconKey }[];
  liveUrl?: string;
  githubUrl?: string;
  isConfidential?: boolean;
  visualVariant: "thrive" | "lifesavers" | "stcrm" | "evoto";
}

export interface AdditionalProductItem {
  id: string;
  title: string;
  context: string;
  description: string;
  highlights: string[];
  confidentialNote?: string;
}

export interface SkillItem {
  name: string;
  icon: IconKey;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degreeOrLevel: string;
  affiliationOrStream: string;
  periodOrScores: string[];
  type: "university" | "school";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialUrl?: string;
}

export interface AiToolItem {
  name: string;
  icon: IconKey;
  role: string;
}

export interface CreativeInterestItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  motif: "music" | "poetry" | "video" | "design";
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const profileData = {
  name: "Paras Sharma",
  initials: "PS",
  role: "Full-Stack Web Developer",
  tagline:
    "Building modern digital experiences with React, Next.js, Node.js and AI-powered technologies.",
  location: "India",
  portfolioUrl: "https://prs4902.itsfolio.tech",
  linkedinUrl: "https://www.linkedin.com/in/prs4902",
  whatsappNumber: "918396923125",
  /**
   * Optional assets — set paths once files exist in `/public`
   * e.g. portraitUrl: "/images/paras-portrait.jpg", resumeUrl: "/Paras-Sharma-Resume.pdf"
   */
  portraitUrl: null as string | null,
  resumeUrl: null as string | null,
  email: "paraspandit4902@gmail.com",
};

export interface SocialIconLink {
  id: string;
  label: string;
  href: string;
  icon: "instagram" | "snapchat" | "youtube";
}

export const socialIconLinks: SocialIconLink[] = [
  {
    id: "instagram",
    label: "Instagram (@_prs4902)",
    href: "https://www.instagram.com/_prs4902/",
    icon: "instagram",
  },
  {
    id: "snapchat",
    label: "Snapchat (prs4902)",
    href: "https://www.snapchat.com/add/prs4902",
    icon: "snapchat",
  },
  {
    id: "youtube",
    label: "YouTube (@_prs4902)",
    href: "https://www.youtube.com/@_prs4902",
    icon: "youtube",
  },
];

export const heroTicker: TechTickerItem[] = [
  { name: "React.js", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Express.js", icon: "express" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "AI", icon: "ai" },
  { name: "RAG", icon: "rag" },
];

export const aboutData = {
  lead: "I'm Paras Sharma, a Full-Stack Web Developer with around two years of professional experience building responsive, user-focused web applications.",
  paragraphs: [
    "I work across the frontend and backend, with a strong focus on React.js, Next.js, JavaScript, TypeScript, Node.js, REST APIs, and database-driven applications.",
    "I enjoy turning ideas and designs into clean, practical digital experiences. My work includes developing reusable UI components, integrating APIs, building dashboards and admin panels, improving user experience, and testing application flows.",
    "I also use AI-assisted development tools for research, problem-solving, prototyping, and improving productivity while carefully reviewing and understanding the code I implement. Outside engineering, a creative instinct for music, poetry, and visual storytelling shapes how I think about rhythm, clarity, and craft.",
    "I'm continuously learning and exploring modern web technologies, AI-powered applications, and better ways to build reliable, maintainable products.",
  ],
  pillars: [
    "Practical experience working on real-world web applications",
    "Frontend-first mindset with full-stack execution",
    "API integration across relational and NoSQL databases",
    "Exposure to automated testing, debugging, and quality assurance",
  ],
  interests: [
    "Frontend & Full-Stack Web Development",
    "React.js & Next.js Applications",
    "MERN Stack Development",
    "AI-Powered Products & Integrations",
    "RAG, Document Intelligence & Vector Search",
    "Performance, Accessibility & Maintainable Code",
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: "supreme-technologies",
    company: "Supreme Technologies",
    role: "Full-Stack Web Developer",
    period: "February 2025 – Present",
    type: "Full-Time",
    summary:
      "Working on end-to-end web application development across frontend interfaces, API integrations, and database-backed business workflows.",
    responsibilities: [
      "Building and maintaining responsive web interfaces using React.js and related modern technologies.",
      "Developing reusable UI components and scalable application features.",
      "Integrating REST APIs and connecting frontend applications with backend services.",
      "Working with databases and data-driven application workflows.",
      "Developing CRM features, dashboards, admin panels, lead-management workflows, and billing-related functionality.",
      "Testing application behaviour, identifying edge-case issues, and improving overall reliability.",
      "Collaborating on implementation, debugging, and ongoing product improvements.",
    ],
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Node.js", icon: "nodejs" },
      { name: "REST APIs", icon: "restapi" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Python", icon: "python" },
    ],
    confidentialityNote:
      "Some project and implementation details are confidential under company NDA and are not described publicly.",
  },
  {
    id: "sisfy",
    company: "SISFY Web and Software Solutions",
    role: "Web Development Intern",
    period: "November 2024 – February 2025",
    type: "Internship",
    summary:
      "Built responsive frontend interfaces while developing a practical foundation in browser automation and software quality assurance.",
    responsibilities: [
      "Worked with HTML, CSS, JavaScript, React.js, and Material UI to build clean user interfaces.",
      "Practised implementing and refining responsive web layouts across screen sizes.",
      "Gained hands-on exposure to manual testing and browser automation using Selenium and Playwright.",
      "Developed a strong foundation in frontend engineering, debugging, and quality assurance.",
    ],
    technologies: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React.js", icon: "react" },
      { name: "Material UI", icon: "mui" },
      { name: "Playwright", icon: "playwright" },
      { name: "Selenium", icon: "selenium" },
    ],
  },
];

export const docLensRagStages: RagStage[] = [
  {
    id: "ingest",
    step: "01",
    title: "Document Ingestion & OCR",
    shortLabel: "OCR & Parsing",
    description:
      "Processes uploaded documents and extracts structured, clean text from scanned pages and multi-format files using OCR and document processing pipelines.",
    details: [
      "Multi-page document parsing & normalization",
      "OCR text extraction for scanned content",
      "Metadata preservation for page & section tracking",
    ],
    tech: ["OCR Pipeline", "Document Processing"],
  },
  {
    id: "chunking",
    step: "02",
    title: "Context-Aware Text Chunking",
    shortLabel: "Text Chunking",
    description:
      "Splits extracted text into semantically coherent chunks with controlled overlap so context boundaries stay intact during retrieval.",
    details: [
      "Structured segmentation with boundary overlap",
      "Preserves paragraph and section context",
      "Links each chunk back to its origin reference",
    ],
    tech: ["Chunking Strategy", "Context Windows"],
  },
  {
    id: "embeddings",
    step: "03",
    title: "Vector Embeddings & PostgreSQL Storage",
    shortLabel: "Vectors + Postgres",
    description:
      "Converts text chunks into dense vector embeddings and persists both vector representations and relational metadata inside PostgreSQL.",
    details: [
      "Unified relational + vector data modeling in PostgreSQL",
      "Indexed embeddings for low-latency similarity lookup",
      "Relational linkage to document titles & page anchors",
    ],
    tech: ["Vector Embeddings", "PostgreSQL"],
  },
  {
    id: "hybrid",
    step: "04",
    title: "Hybrid Retrieval (Semantic + Keyword)",
    shortLabel: "Hybrid Search",
    description:
      "Combines semantic vector search with exact keyword retrieval so queries match both conceptual meaning and precise domain terminology.",
    details: [
      "Semantic similarity search across vector embeddings",
      "Keyword retrieval for exact terms, IDs, and phrases",
      "Merged candidate ranking for higher recall and precision",
    ],
    tech: ["Semantic Search", "Keyword Retrieval", "Hybrid Retrieval"],
  },
  {
    id: "grounded-qa",
    step: "05",
    title: "Grounded Answers & Source References",
    shortLabel: "Source-Cited Q&A",
    description:
      "Generates clear, relevant responses grounded strictly in retrieved document chunks and surfaces verifiable source references in the UI.",
    details: [
      "Context-grounded LLM synthesis",
      "Inline source references back to retrieved passages",
      "Usable document-question-answering interface",
    ],
    tech: ["RAG Pipeline", "Source Attribution"],
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    id: "thrive-vision",
    name: "Thrive Vision",
    subtitle: "Multi-Provider AI & Search Application",
    category: "AI Engineering",
    description:
      "An AI-focused application built with Next.js exploring unified integrations across multiple leading AI model providers and real-time web search.",
    purpose:
      "Enable flexible experimentation and workflow orchestration across diverse LLM providers paired with live search context.",
    contribution: [
      "Built application workflows in Next.js with modular AI service integrations.",
      "Integrated capabilities across OpenAI, Anthropic, Gemini, Groq, and Perplexity.",
      "Connected live search-augmented retrieval workflows using SerpAPI.",
    ],
    stack: [
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "OpenAI", icon: "chatgpt" },
      { name: "Anthropic", icon: "anthropic" },
      { name: "Gemini", icon: "gemini" },
      { name: "Perplexity", icon: "perplexity" },
      { name: "SerpAPI", icon: "serpapi" },
    ],
    visualVariant: "thrive",
  },
  {
    id: "the-lifesavers",
    name: "TheLifeSavers",
    subtitle: "Healthcare Web Platform",
    category: "Production Web Platform",
    description:
      "A healthcare-related web platform supported by operational admin tooling, billing workflows, and lead tracking.",
    purpose:
      "Streamline internal healthcare operations, customer lead management, and invoicing workflows.",
    contribution: [
      "Worked on admin-panel functionality for internal platform operations.",
      "Built and supported invoice-related workflows and record management.",
      "Implemented lead-management features to support inquiry tracking.",
    ],
    stack: [
      { name: "React.js", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "REST APIs", icon: "restapi" },
      { name: "Node.js", icon: "nodejs" },
    ],
    liveUrl: "https://thelifesavers.in",
    visualVariant: "lifesavers",
  },
  {
    id: "st-crm",
    name: "ST CRM",
    subtitle: "API-Driven Customer Management System",
    category: "CRM & Dashboards",
    description:
      "A CRM application built with React.js and structured REST API integrations for day-to-day customer and pipeline operations.",
    purpose:
      "Provide teams with responsive frontend interfaces connected cleanly to backend CRM endpoints.",
    contribution: [
      "Developed modular frontend application features using React.js.",
      "Integrated REST API-driven workflows for live data synchronization and state updates.",
    ],
    stack: [
      { name: "React.js", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "REST APIs", icon: "restapi" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
    isConfidential: true,
    visualVariant: "stcrm",
  },
  {
    id: "evoto-crm",
    name: "Evoto CRM",
    subtitle: "Full-Stack CRM with Python & PostgreSQL",
    category: "Full-Stack CRM",
    description:
      "A full-stack CRM platform combining a responsive React.js frontend with Python backend services and PostgreSQL data storage.",
    purpose:
      "Support structured customer records and reliable backend-connected CRM workflows.",
    contribution: [
      "Built frontend application views and interactive workflows in React.js.",
      "Collaborated on backend-connected data workflows backed by Python and PostgreSQL.",
    ],
    stack: [
      { name: "React.js", icon: "react" },
      { name: "Python", icon: "python" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "REST APIs", icon: "restapi" },
    ],
    isConfidential: true,
    visualVariant: "evoto",
  },
];

export const additionalProductWork: AdditionalProductItem[] = [
  {
    id: "mobile-billing-app",
    title: "Cross-Platform Billing Application",
    context: "Android & iOS",
    description:
      "Worked on a mobile billing application supporting custom company branding, digital signatures, and lead-management functionality.",
    highlights: [
      "Company branding customization",
      "Digital signature capture",
      "Lead-management workflows",
    ],
    confidentialNote: "Client & internal implementation details kept private",
  },
  {
    id: "driver-mobility-app",
    title: "Driver-Focused Mobility Application",
    context: "Workflow Product",
    description:
      "Contributed to a driver-focused application featuring operational workflow concepts similar to ride-hailing products.",
    highlights: [
      "Driver workflow interfaces",
      "Trip & status flow concepts",
      "Quality and behavior testing",
    ],
    confidentialNote: "Further details withheld due to confidentiality restrictions",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Component architectures, accessible responsive interfaces, and state-driven web applications.",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "JavaScript (ES6+)", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Material UI", icon: "mui" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Redux Toolkit", icon: "redux" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "Server-side APIs, service integrations, and reliable backend business logic.",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST APIs", icon: "restapi" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Relational modeling, NoSQL document stores, and vector-backed persistence.",
    skills: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
    ],
  },
  {
    id: "testing",
    title: "Testing & Quality",
    description:
      "End-to-end browser automation, component testing, and thorough manual verification.",
    skills: [
      { name: "Playwright", icon: "playwright" },
      { name: "Selenium", icon: "selenium" },
      { name: "Jest", icon: "jest" },
      { name: "React Testing Library", icon: "testinglibrary" },
      { name: "Manual Testing", icon: "manualtesting" },
      { name: "Debugging & Code Review", icon: "debugging" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description:
      "Version control, UI collaboration, containerization, and AI-assisted development.",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Figma", icon: "figma" },
      { name: "Docker", icon: "docker", note: "Learning" },
      { name: "AI-Assisted Tools", icon: "ai" },
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: "bca",
    institution: "Maharaja Agrasen Institute of Management and Technologies",
    degreeOrLevel: "Bachelor of Computer Applications (BCA)",
    affiliationOrStream: "Affiliated with Kurukshetra University",
    periodOrScores: ["2021 – 2024"],
    type: "university",
  },
  {
    id: "school",
    institution: "Maharishi Dayanand Senior Secondary School, Hafizpur",
    degreeOrLevel: "Senior Secondary & High School",
    affiliationOrStream:
      "Stream: Non-Medical — Physics, Chemistry, and Mathematics (PCM)",
    periodOrScores: ["Class XII: 88.6%", "Class X: 76%"],
    type: "school",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: "aws-dva",
    title: "AWS DVA-C02 — Domain 3 Review",
    issuer: "AWS Developer Associate Prep",
  },
  {
    id: "reactjs-gl",
    title: "ReactJS",
    issuer: "Great Learning",
  },
  {
    id: "web-testdome",
    title: "Web Developer",
    issuer: "TestDome",
  },
  {
    id: "html-lumos",
    title: "HTML",
    issuer: "Lumos",
  },
];

export const aiToolsData: AiToolItem[] = [
  { name: "ChatGPT", icon: "chatgpt", role: "Reasoning & Architecture" },
  { name: "Claude Code", icon: "claudecode", role: "Agentic Coding & Refactoring" },
  { name: "GitHub Copilot", icon: "copilot", role: "Inline Pair Programming" },
  { name: "Cursor", icon: "cursor", role: "AI-Native Code Editor" },
  { name: "Google Gemini", icon: "gemini", role: "Multimodal & Long-Context AI" },
  { name: "Grok", icon: "grok", role: "Research & Real-Time Queries" },
  { name: "Google Stitch", icon: "stitch", role: "UI Concepting & Design" },
  { name: "Napkin", icon: "napkin", role: "Visual Diagrams & Flows" },
  { name: "Google Antigravity", icon: "antigravity", role: "Autonomous Dev Workflows" },
  { name: "OpenAI Codex", icon: "codex", role: "Code Synthesis & Analysis" },
  { name: "Google Flow", icon: "googleflow", role: "Creative & Media Workflows" },
];

export const creativeInterests: CreativeInterestItem[] = [
  {
    id: "music",
    title: "Punjabi Music",
    subtitle: "Rhythm, lyricism & sonic discovery",
    description:
      "Discovering and listening to music—especially Punjabi music—fuels my sense of cadence, pacing, and emotional tone in digital work.",
    motif: "music",
  },
  {
    id: "poetry",
    title: "Poetry & Creative Writing",
    subtitle: "Distilling thoughts into clear lines",
    description:
      "Writing poetry sharpens how I choose words, structure ideas, and communicate clearly—whether in verse or in user interfaces.",
    motif: "poetry",
  },
  {
    id: "video",
    title: "Short-Form Video & Editing",
    subtitle: "Pacing, cuts & visual storytelling",
    description:
      "Creating and editing short-form creative videos builds an instinct for motion timing, visual transitions, and holding viewer attention.",
    motif: "video",
  },
  {
    id: "digital",
    title: "Digital Creativity",
    subtitle: "Visual exploration & interface craft",
    description:
      "Experimenting with visual ideas, digital storytelling, and design keeps engineering curious, expressive, and human-centered.",
    motif: "design",
  },
];
