import ResponsiveNav from "@/components/ResponsiveNav";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import ExperienceCard from "@/components/ExperienceCard";
import Footer from "@/components/Footer";
import { projects } from "@/lib/projects";
import { experiences } from "@/lib/experience";
import LiquidEther from "@/components/LiquidEther";

export default function HomePage() {
  return (
    <>
      <ResponsiveNav />
      <main>
        <Hero />
        <Section
          id="tech-stack"
          title="Tech Stack"
          subtitle="The tools and technologies I use to build things."
        >
          <TechStack />
        </Section>
        <Section
          id="projects"
          title="Selected Projects"
          subtitle="A few things I’ve shipped recently."
        >
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Section>
        <Section
          id="experience"
          title="Experience"
          subtitle="Where I've worked and what I've done."
        >
          <div className="flex flex-col gap-6">
            {experiences.map((e) => (
              <ExperienceCard key={e.company} experience={e} />
            ))}
          </div>
        </Section>
        <Section id="about" title="About" subtitle="A quick snapshot.">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-5">
              <h3 className="font-semibold">Expertise</h3>
              <p className="text-white/70 mt-2">
                An AI engineer specializing in Python, LLMs, AI agents, and
                AgentOps. With extensive experience in building fullstack and
                mobile applications. I have got a thing for design too!
              </p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold">Approach</h3>
              <p className="text-white/70 mt-2">
                Product‑minded, design‑driven, and pragmatic. Clean
                architecture, DX, and performance first.
              </p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold">Location</h3>
              <p className="text-white/70 mt-2">
                Addis Ababa, Ethiopia — open to remote collaboration.
              </p>
            </div>
          </div>
        </Section>
        <Section
          id="contact"
          title="Contact"
          subtitle="Have a project or role in mind?"
        >
          <div className="card p-6">
            <p className="text-white/80">
              Email me at{" "}
              <a
                className="underline hover:opacity-80"
                href="mailto:you@example.com"
              >
                bemnetaschalewwodaj@gmail.com
              </a>{" "}
              or connect via LinkedIn.
            </p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
