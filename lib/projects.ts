export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Shown as text on the project page. */
  builtWith: string;
  /** Skills from lib/skills.ts that this project used. */
  skills: string[];
  role: string;
  url: string;
  isCode?: boolean;
  why: string;
  did: string[];
  alt: string;
  description: string;
};

/** The first seven are featured. Add more below them and the page zooms out a second time to show all. */
export const FEATURED = 7;

export const projects: Project[] = [
  {
    slug: "dayzen",
    name: "Dayzen",
    tagline: "An HR and project system your team can simply ask.",
    builtWith: "React, Node.js, Express, MySQL, MCP",
    skills: ["React", "Node.js", "Express", "MySQL", "MCP", "Tailwind CSS"],
    role: "Product lead and engineer",
    url: "https://www.dayzen.io",
    why: "Booking a day off or finding out who is away meant hunting for the right screen. An assistant can skip the screen, as long as it follows the same rules.",
    did: [
      "Lead product work across HR and project management",
      "Built the MCP tools that connect it to AI assistants",
      "Built geofenced attendance, field visits and remote work",
      "Built the mobile app modules, push and over-the-air updates",
    ],
    alt: "Dayzen dashboard with attendance, leave balance and team posts",
    description:
      "Dayzen is an HR and project management system. Dhruvil Dhamecha leads product work on it and built the MCP tools that connect it to AI assistants.",
  },
  {
    slug: "squadexa",
    name: "Squadexa AI",
    tagline: "AI writing tools used in 180+ countries.",
    builtWith: "Next.js, Python, LangChain, RAG, GSAP",
    skills: ["Next.js", "Python", "LangChain", "RAG", "AI/ML", "GSAP"],
    role: "Full stack developer",
    url: "https://www.squadexa.ai",
    why: "Online shops need a lot of product copy, and most AI copy reads like AI wrote it.",
    did: [
      "Built the language pipelines with custom tokenisation and RAG",
      "Shipped the humaniser, plagiarism checker and AI detector",
      "Built the admin panel",
    ],
    alt: "Squadexa AI home page",
    description:
      "Squadexa AI is a set of AI writing tools used in 180+ countries. See how Dhruvil Dhamecha built its RAG pipelines, humaniser, plagiarism checker and AI detector.",
  },
  {
    slug: "casa39",
    name: "Casa39",
    tagline: "A shopping assistant for an Italian home store.",
    builtWith: "Next.js, Python, LangChain",
    skills: ["Next.js", "Python", "LangChain", "AI/ML"],
    role: "Full stack developer",
    url: "https://www.casa39.it",
    why: "Choosing tiles and taps raises a lot of questions. The assistant answers them and takes shoppers through to checkout.",
    did: [
      "Built the assistant from product search to checkout",
      "Built the admin panel for leads and conversations",
      "Made the chatbot easy for the store team to customise",
    ],
    alt: "Casa39 online store home page",
    description:
      "An AI shopping assistant for the Italian home store Casa39, built by Dhruvil Dhamecha with Next.js, Python and LangChain. It guides shoppers from search to checkout.",
  },
  {
    slug: "soni-and-soni",
    name: "Soni & Soni",
    tagline: "A law firm site where clients book their own slot.",
    builtWith: "Next.js, MySQL, Google Calendar",
    skills: ["Next.js", "MySQL", "Tailwind CSS"],
    role: "Full stack developer",
    url: "https://www.soniandsoni.legal",
    why: "Clients had to call to find a free hour. Now they pick one, and it lands in the lawyer's calendar.",
    did: [
      "Built lawyer slot booking",
      "Built two-way Google Calendar sync",
      "Built the admin panel for bookings, leads and content",
    ],
    alt: "Soni and Soni law firm website",
    description:
      "A law firm website with slot booking and two-way Google Calendar sync, built by Dhruvil Dhamecha with Next.js and MySQL.",
  },
  {
    slug: "learnexik",
    name: "Learnexik",
    tagline: "A course platform for teachers and students.",
    builtWith: "MongoDB, Express, React, Node.js",
    skills: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    role: "Everything, on my own",
    url: "https://github.com/Dhruvil0037/Learnexik",
    isCode: true,
    why: "My own project, built to learn how payments, video and progress tracking fit together.",
    did: [
      "Teachers create courses and upload lectures",
      "Students buy a course and pick up where they left off",
      "Separate access for teachers and students",
    ],
    alt: "Learnexik course platform home page",
    description:
      "Learnexik is an open source course platform for teachers and students, built by Dhruvil Dhamecha with MongoDB, Express, React and Node.js.",
  },
  {
    slug: "cormidect",
    name: "Cormidect",
    tagline: "Community chat with live voice and video.",
    builtWith: "Next.js, TypeScript, Socket.io, PostgreSQL, LiveKit",
    skills: ["Next.js", "TypeScript", "Socket.io", "WebSockets", "PostgreSQL", "Zustand"],
    role: "Everything, on my own",
    url: "https://github.com/Dhruvil0037/Cormidect",
    isCode: true,
    why: "My own project, built to get real-time right: messages, calls and roles in one place.",
    did: ["Live messages over Socket.io", "Voice and video rooms with LiveKit", "Communities with invites and roles"],
    alt: "Cormidect video call",
    description:
      "Cormidect is an open source community chat app with live voice and video, built by Dhruvil Dhamecha with Next.js, Socket.io, PostgreSQL and LiveKit.",
  },
  {
    slug: "kartipr",
    name: "KartIPR",
    tagline: "A marketplace for patents, trademarks and copyrights.",
    builtWith: "Next.js, MySQL, Zustand",
    skills: ["Next.js", "MySQL", "Zustand", "Tailwind CSS", "Framer Motion"],
    role: "Full stack developer",
    url: "https://www.kartipr.com",
    why: "People own ideas they never use, and others are looking to buy them.",
    did: [
      "Built the marketplace to buy, sell and license IP",
      "Built listing management and lead tracking",
      "Built analytics and the blog editor",
    ],
    alt: "KartIPR marketplace home page",
    description:
      "KartIPR is a marketplace to buy, sell and license patents, trademarks and copyrights, built by Dhruvil Dhamecha with Next.js and MySQL.",
  },
];

export const imageOf = (project: Project) => `/projects/${project.slug}.webp`;

export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const at = (n: number) => projects[(n + projects.length) % projects.length];
  return { previous: at(i - 1), next: at(i + 1) };
}

/** A small demo on the Dayzen page. The people in it are made up. */
export const dayzenDemo = [
  {
    label: "Book leave",
    question: "Take Friday off for me",
    steps: ["Checks who is asking", "Reads your leave balance", "Sends the request to your manager"],
    answer: "Friday requested. Waiting for approval.",
  },
  {
    label: "Who is out?",
    question: "Who from my team is out this week?",
    steps: ["Checks what you are allowed to see", "Reads approved leave"],
    answer: "Two people: Priya on Thursday, Rohan all week.",
  },
  {
    label: "Find blockers",
    question: "What is blocking the website launch?",
    steps: ["Finds the project", "Reads its blocked tasks"],
    answer: "Two tasks: payment testing and final copy.",
  },
];
