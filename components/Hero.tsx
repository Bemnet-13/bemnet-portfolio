"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PixelBlast from "./PixelBlast";
import { Urbanist } from "next/font/google";

const urbanist = Urbanist({ subsets: ["latin"], weight: ["400", "700"] });

export default function Hero() {
  return (
    <section className={`relative pt-28 pb-20 ${urbanist.className}`}>
      <div className="absolute top-0 left-0 w-full h-full z-[-1]">
        <PixelBlast
          variant="circle"
          pixelSize={8}
          color="#a78bfa"
          patternScale={3}
          patternDensity={0.1}
          pixelSizeJitter={0.5}
          enableRipples
          rippleSpeed={0.2}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.6}
          edgeFade={0.25}
          transparent
        />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center container-balanced relative z-10 pointer-events-none"
      >
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I&apos;m <span className="gradient-text">Bemnet Aschalew</span>.
            <br />I build production-ready AI agents.
          </h1>
          <p className="mt-6 text-white text-lg max-w-prose mx-auto">
            AI engineer specializing in Python, LLMs, AI agents and AgentOps. I
            turn complex ideas into optimized AI agents.
          </p>
          <div className="mt-8 flex gap-3 justify-center pointer-events-auto">
            <Link
              href="#projects"
              className="px-5 py-3 rounded-2xl bg-white text-black hover:opacity-90 transition"
            >
              View Projects
            </Link>
            <a
              href="mailto:you@example.com"
              className="px-5 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
