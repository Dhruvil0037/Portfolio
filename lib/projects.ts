export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Shown as text on the project page. */
  builtWith: string;
  /** Skills from lib/skills.ts that this project used. */
  skills: string[];
  role: string;
  /** Left out when there is nothing public to open. `note` then says why. */
  url?: string;
  note?: string;
  isCode?: boolean;
  why: string;
  did: string[];
  alt: string;
  description: string;
};

/** The first nine are featured. Add more below them and the page zooms out a second time to show all. */
export const FEATURED = 9;

/** The opening has a start position for seven cards, so it shows the first seven. */
export const IN_RING = 7;

export const projects: Project[] = [
  {
    slug: "dayzen",
    name: "Dayzen",
    tagline: "An HR and project system your team can simply ask.",
    builtWith: "React, Node.js, Express, PostgreSQL, MCP",
    skills: ["React", "Node.js", "Express", "PostgreSQL", "MCP", "Tailwind CSS"],
    role: "Created it from scratch, on my own",
    url: "https://www.dayzen.io",
    why: "Booking a day off or finding out who is away meant hunting for the right screen. An assistant can skip the screen, as long as it follows the same rules.",
    did: [
      "Built the whole product, for many companies on one system",
      "Built an assistant you can type or talk to",
      "Made it stay within your role and ask before it changes anything",
      "Built the MCP tools that connect it to Claude and ChatGPT",
    ],
    alt: "Dayzen dashboard with attendance, leave balance and team posts",
    description:
      "Dayzen is a multi-tenant HR and project management SaaS with an AI assistant. Dhruvil Dhamecha created it from scratch, including the MCP tools that connect it to Claude and ChatGPT.",
  },
  {
    slug: "capking",
    name: "Capking",
    tagline: "Drop in a video and it captions itself.",
    builtWith: "Next.js, TypeScript, Python, FastAPI, Docker",
    skills: ["Next.js", "React", "TypeScript", "Zustand", "Tailwind CSS", "Python", "FastAPI", "Docker", "AI/ML"],
    role: "Everything, on my own",
    url: "https://capking.rexiops.dev",
    why: "Most caption tools struggle when people mix Hindi and English. This one is made for India first, Hinglish included.",
    did: [
      "Built the editor: captions, timeline, templates and undo",
      "Built the speech service that times every word",
      "Made the video export run inside the browser",
      "Kept the video on your device and sent only its audio",
    ],
    alt: "Capking caption editor with Hinglish captions, templates and a timeline",
    description:
      "Capking is a caption editor for videos in Indian languages and Hinglish. Dhruvil Dhamecha built the editor, the speech service and the in-browser video export on his own.",
  },
  {
    slug: "voice-agent",
    name: "Voice calling agent",
    tagline: "An AI that answers the phone and knows the company.",
    builtWith: "Python, Pipecat, RAG, speech to text, text to speech",
    skills: ["Python", "RAG", "AI/ML"],
    role: "Led the architecture, in a team",
    note: "Internal, not released yet",
    why: "Callers ask the same things again and again. An agent can answer them, as long as it is quick and doesn't make things up.",
    did: [
      "Designed how the call, speech and language model fit together",
      "Used RAG so answers come from the company's documents",
      "Planned what the model sees at each turn of a call",
    ],
    alt: "Diagram of a call: speech to text, a language model with company documents, then text to speech",
    description:
      "An internal AI agent that answers phone calls using a company's own documents. Dhruvil Dhamecha led its architecture, with speech to text, RAG and text to speech.",
  },
  {
    slug: "ai-game-generator",
    name: "AI Game Generator",
    tagline: "Describe a game, then play it.",
    builtWith: "Next.js, TypeScript, Three.js, PostgreSQL",
    skills: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS", "AI/ML"],
    role: "Personal project",
    note: "The code is private",
    why: "Making even a small 3D game takes days of setup. Here you chat, and an AI agent writes the game while you watch.",
    did: [
      "The agent asks about the game before it builds",
      "It writes and edits the files in a safe sandbox",
      "The game runs live next to the chat",
    ],
    alt: "AI Game Generator start screen with a box to describe a game",
    description:
      "A personal project by Dhruvil Dhamecha: chat with an AI agent that writes a 3D browser game in a sandbox and runs it beside the chat.",
  },
  {
    slug: "nimbus",
    name: "Nimbus",
    tagline: "Answers Instagram comments with a message.",
    builtWith: "Next.js, Express, TypeScript, PostgreSQL, Redis",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    role: "Everything, on my own",
    note: "Internal, not online",
    why: 'People comment "price?" and then wait for hours. This replies in their messages as soon as they ask.',
    did: [
      "Built the automation builder with a live phone preview",
      "Built a queue that sends within Instagram's limits",
      "Made sure nobody gets the same message twice",
      "Added WhatsApp replies and broadcasts",
    ],
    alt: "Nimbus automation builder with a phone preview of the reply",
    description:
      "Nimbus is an internal tool that turns Instagram comments and WhatsApp keywords into automatic replies, built by Dhruvil Dhamecha with Next.js, Express, PostgreSQL and Redis.",
  },
  {
    slug: "squadexa",
    name: "Squadexa AI",
    tagline: "AI tools for writing and checking copy.",
    builtWith: "Next.js, Python, RAG, GSAP",
    skills: ["Next.js", "Python", "RAG", "AI/ML", "GSAP"],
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
      "Squadexa AI is a set of AI tools for writing and checking copy. See how Dhruvil Dhamecha built its RAG pipelines, humaniser, plagiarism checker and AI detector.",
  },
  {
    slug: "casa39",
    name: "Casa39",
    tagline: "A shopping assistant for an Italian home store.",
    builtWith: "Next.js, Python",
    skills: ["Next.js", "Python", "AI/ML"],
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
      "An AI shopping assistant for the Italian home store Casa39, built by Dhruvil Dhamecha with Next.js and Python. It guides shoppers from search to checkout.",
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
];

export const imageOf = (project: Project) => `/img/${project.slug}`;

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
