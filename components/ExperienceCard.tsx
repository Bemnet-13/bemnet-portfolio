"use client";

import { motion } from "framer-motion";
import { Building2, CalendarDays, CheckCircle2 } from "lucide-react";
import { Experience } from "@/lib/experience";
import React from "react";

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  // For the interactive glow; safe no-op on touch devices
  const onGlowMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative group"
      aria-label={`${experience.role} at ${experience.company}`}
    >
      {/* Gradient ring + interactive glow */}
      <div
        onMouseMove={onGlowMove}
        className={`
          card relative overflow-hidden rounded-2xl p-[1px]
          before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl
          before:bg-[conic-gradient(from_140deg,#6a5cff_0%,#a78bfa_25%,#22d3ee_50%,#6a5cff_75%,#a78bfa_100%)]
          before:opacity-20 before:transition-opacity before:duration-300
          group-hover:before:opacity-40
          after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl
          after:[background:radial-gradient(600px_circle_at_var(--x,50%)_var(--y,50%),rgba(82,39,255,0.18),transparent_45%)]
          after:opacity-0 group-hover:after:opacity-100 after:transition-opacity after:duration-300
        `}
      >
        {/* Inner surface */}
        <div
          className="
            relative rounded-2xl bg-white/5
            backdrop-blur-md p-5 md:p-6
            ring-1 ring-white/10
          "
        >
          {/* Subtle vertical timeline accent */}
          <span
            aria-hidden
            className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"
          />

          <header className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3
                className="
                  text-xl md:text-2xl font-semibold tracking-tight
                  bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent
                "
              >
                {experience.role}
              </h3>

              <div className="mt-1 flex items-center gap-2 text-white/70">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/10">
                  <Building2 className="h-3.5 w-3.5" />
                </span>
                <span className="truncate">{experience.company}</span>
              </div>
            </div>

            {/* Date badge */}
            <div
              className="
                shrink-0 inline-flex items-center gap-1.5 rounded-full
                bg-white/10 px-3 py-1 text-xs font-medium text-white/80
                ring-1 ring-inset ring-white/15
              "
              aria-label="Dates"
              title={`${experience.start} – ${experience.end}`}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              <span className="whitespace-nowrap">
                {experience.start} – {experience.end}
              </span>
            </div>
          </header>

          {/* Divider */}
          <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Milestones */}
          <ul className="mt-4 space-y-2.5 text-white/85">
            {experience.milestones.map((milestone, i) => (
              <li
                key={i}
                className="
                  relative pl-7 leading-relaxed
                  before:absolute before:left-0 before:top-1.5
                "
              >
                <span className="absolute left-0 top-0 inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/15">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                {milestone}
              </li>
            ))}
          </ul>

          {/* Subtle corner decorations */}
          <span
            aria-hidden
            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500/20 to-cyan-400/10 blur-3xl"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-gradient-to-tr from-fuchsia-500/15 to-indigo-500/10 blur-3xl"
          />
        </div>
      </div>
    </motion.article>
  );
}
