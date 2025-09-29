"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

export default function ProjectCard({ project }: { project: {
  title: string;
  description: string;
  tech: string[];
  href?: string;
  image?: string;
}}) {
  return (
    <motion.a
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      href={project.href || "#"}
      target={project.href ? "_blank" : undefined}
      rel={project.href ? "noreferrer" : undefined}
      className="card p-5 block hover:scale-[1.01] transition"
    >
      <div className="aspect-video rounded-xl overflow-hidden bg-white/5 relative">
        {project.image ? (
          <Image src={project.image} alt={project.title} fill className="object-cover" />
        ) : (
          <div className="w-full h-full grid place-items-center text-white/50">
            <span>No image</span>
          </div>
        )}
      </div>
      <div className="mt-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          {project.href && <ExternalLink className="h-4 w-4 text-white/60" />}
        </div>
        <p className="text-white/70 mt-1">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/5">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
