export const statement =
  "My favourite part of programming is designing systems that actually scale. I think through the data, the user's path and the load before I write a line of code. Then I build all of it, from the schema to the last hover.";

export const facts = [
  { title: "Leading product work on Dayzen", detail: "at Squadkin in Ahmedabad" },
  { title: "2+ years building for clients", detail: "in India, Italy and beyond" },
  { title: "Open to remote roles", detail: "B.Tech in IT, 8.7 CGPA" },
];

export const jobs = [
  {
    title: "Software Developer Intern",
    company: "Elsner",
    dates: "January to July 2024",
    text: "Started in React, then moved to full stack work.",
  },
  {
    title: "Associate Software Developer",
    company: "Elsner",
    dates: "July 2024 to January 2025",
    text: "Led a large React and Laravel integration, and delivered 6+ projects.",
  },
  {
    title: "Senior Full Stack Developer",
    company: "Squadkin",
    dates: "April 2025 to now",
    text: "Leading product work on Dayzen, and building AI, web and eCommerce products for clients abroad.",
  },
];

/** `main` skills get a logo from public/skills. The rest are one line under them. */
export const skillGroups = [
  {
    name: "Frontend",
    main: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Redux", "Zustand", "GSAP", "Framer Motion"],
    also: ["TanStack Query", "Three.js", "Shadcn UI", "Material UI", "HTML", "CSS"],
  },
  {
    name: "Backend",
    main: ["Node.js", "Express", "FastAPI", "Socket.io", "GraphQL", "System design"],
    also: ["RESTful APIs", "WebSockets", "PHP", "Laravel", "Apache", "Clerk"],
  },
  {
    name: "Data",
    main: ["MongoDB", "PostgreSQL", "MySQL", "Prisma ORM"],
    also: ["Convex", "NumPy", "Pandas"],
  },
  { name: "AI", main: ["Python", "RAG", "MCP", "AI/ML"], also: [] },
  { name: "Tools", main: ["Git", "GitHub", "Docker", "Jest"], also: ["GitLab", "SaaS development"] },
];

export const skills = skillGroups.flatMap(({ main, also }) => [...main, ...also]);

/** Answered in full sentences, so a search engine or an AI assistant can quote one on its own. */
export const questions = [
  {
    q: "Who is Dhruvil Dhamecha?",
    a: "Dhruvil Dhamecha is a senior full stack developer in Ahmedabad, India. He works at Squadkin Technologies, where he leads product work on Dayzen, an HR and project management system.",
  },
  {
    q: "What does Dhruvil build?",
    a: "He builds AI products, real-time systems and fast Next.js apps. His work includes Dayzen, the Squadexa AI writing tools, a shopping assistant for the Italian store Casa39, and the KartIPR marketplace.",
  },
  {
    q: "Which technologies does Dhruvil use?",
    a: "His core stack is Next.js, React, Node.js, Express and PostgreSQL. For AI work he uses Python, FastAPI, RAG and MCP. He also works with MongoDB, MySQL, Socket.io, Docker and GSAP.",
  },
  {
    q: "How much experience does Dhruvil have?",
    a: "He has 2+ years of professional experience. He started as an intern at Elsner Technologies in January 2024, became an associate software developer there, and joined Squadkin as a senior full stack developer in April 2025.",
  },
  {
    q: "Is Dhruvil available for remote work?",
    a: "Yes. Dhruvil is open to remote roles and works from Ahmedabad, India (IST, UTC+5:30).",
  },
  {
    q: "Where did Dhruvil study?",
    a: "He has a B.Tech in Information Technology from L.J. Institute of Engineering and Technology, Ahmedabad, with an 8.7 CGPA.",
  },
  {
    q: "How can I contact Dhruvil?",
    a: "Use the contact form on this site, or message him on LinkedIn.",
  },
];
