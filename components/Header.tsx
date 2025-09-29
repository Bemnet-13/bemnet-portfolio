"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Logo from "@/public/logos/Logo.svg";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["300"],
  subsets: ["latin"],
  display: "swap",
});

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur border-b border-white/10" : ""
      }`}
    >
      <div
        className={`container-balanced flex items-center justify-center py-4 ${poppins.className}`}
      >
        <nav className="flex items-center gap-12 text-sm text-white/80">
          <Link href="/#projects" className="hover:text-white">
            Projects
          </Link>
          <Link href="/#about" className="hover:text-white">
            About
          </Link>
          {/* </nav> */}
          <Link
            href="/"
            className={`font-semibold tracking-tight text-4xl mx-8`}
          >
            <Image src={Logo} alt="Logo" width={100} height={100} />
          </Link>
          {/* <nav className="flex items-center gap-12 text-sm text-white/80"> */}
          {/* <Link href="/#tech-stack" className="hover:text-white">
            Tech Stack
          </Link> */}
          <Link href="/#experience" className="hover:text-white">
            Experience
          </Link>
          <Link href="/#contact" className="hover:text-white">
            Contact
          </Link>
          {/* <div className="flex items-center gap-4">
            <a
              href="https://github.com/yourhandle"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-white"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/yourhandle"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div> */}
        </nav>
      </div>
    </header>
  );
}
