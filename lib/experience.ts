export interface Experience {
  role: string;
  company: string;
  start: string;
  end: string;
  milestones: string[];
}

export const experiences: Experience[] = [
  {
    role: "AI Engineer Intern",
    company: "Kifiya Financial Technologies (KFT)",
    start: "Feb 2025",
    end: "July 2025",
    milestones: [
      "Led the development of an internal software developer assistant agent from helping out from documentation to code generation.",
      "Participated in agentic virtual assistant system development using LangChain and LLMs.",
      "Collaborated with cross-functional teams to integrate AI solutions into existing workflows, improving efficiency by significant margin.",
      "Collaborated with a senior AI engineer to assist with ML data pipelines and model training tasks.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Ethio Advise ",
    start: "Feb 2025",
    end: "Present",
    milestones: [
      "Contributed to the development of Ethio Advise's website built with Wordpress and Elementor, enhancing user experience and functionality.",
      "Built and experimented with AI agents for internal automation tasks using Google's Agent Development Kit (ADK).",
      "Effectively utilized AI content generation tools to create engaging marketing materials, including graphics and videos.",
    ],
  },
  {
    role: "Lead AI Engineer",
    company: "Ubuntu AI LLC. ",
    start: "July 2025",
    end: "August 2025",
    milestones: [
      "Effectively led the AI agent development efforts for the AI agent focused startup, Ubuntu AI.",
      "Spearheaded the design, implementation and deployment of AI agents using Gooogle's Agent Development KIt.",
      "Effectively setup Google Cloud infrastructure (Cloud Run, Cloud Functions, Firestore) and CI/CD pipelines for seamless deployment and scalability of AI solutions.",
      "Used backend technologies such as FastAPI to build robust and scalable APIs to expose AI agent functionalities",
    ],
  },
];
