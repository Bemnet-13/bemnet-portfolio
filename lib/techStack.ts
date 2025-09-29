export type Tech = {
  name: string;
  logo: string; // SVG URL or local /public path
};

export const techs: Tech[] = [
  { name: "Python", logo: "https://cdn.simpleicons.org/python" },
  { name: "Langchain", logo: "https://cdn.simpleicons.org/langchain" },
  // Interpreting "Agent Development Kit" as OpenAI ADK → use OpenAI brand mark:
  { name: "Agent Development Kit", logo: "/logos/Google__G__logo.svg" },
  { name: "n8n", logo: "https://cdn.simpleicons.org/n8n" },
  { name: "PyTorch", logo: "https://cdn.simpleicons.org/pytorch" },
  { name: "TensorFlow", logo: "https://cdn.simpleicons.org/tensorflow" },
];
