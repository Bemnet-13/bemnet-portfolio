export type Project = {
  title: string;
  description: string;
  tech: string[];
  href?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "aioserve - An ASGI web framework for Python",
    description:
      "Lightweight, high-performance ASGI web framework for building APIs and web apps with Python with support for MCP servers and more.",
    tech: ["Python", "ASGI", "MCP"],
    href: "https://github.com/Bemnet-13/aioserve",
    image: "",
  },
  {
    title: "NephroAI",
    description:
      "A machine learning model to predict the onset of Acute Kidney Injury (AKI) in hospitalized patients. It incorporates RAG techniques to have a chatbot that answers Kidney-health based queries.",
    tech: [
      "React",
      "Flask",
      "Python",
      "Machine Learning",
      "Random Forests",
      "SVM",
      "Naive Bayes",
      "RAG",
    ],
    href: "https://github.com/Bemnet-13/kidney-failure-prediction",
    image: "",
  },
  {
    title: "Luminora AI ",
    description:
      "A web application that allows users to upload documents, ask questions, and receive answers based on the content of the documents using LLMs and RAG techniques.",
    tech: ["Python", "ADK", "LangChain", "LangGraph", "RAG", "AI Agents"],
    href: "#",
    image: "",
  },
];
