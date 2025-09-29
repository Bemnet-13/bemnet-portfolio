import Section from "./Section";
import { techs } from "@/lib/techStack";

export default function TechStack() {
  return (
    <div className="flex flex-wrap justify-center gap-8 md:gap-12 lg:gap-16">
      {techs.map((tech) => (
        <div key={tech.name} className="flex flex-col items-center gap-2 p-4">
          <img src={tech.logo} alt={tech.name} width={64} height={64} />
          <span>{tech.name}</span>
        </div>
      ))}
    </div>
  );
}
