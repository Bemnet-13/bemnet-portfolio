"use client";
import React, { useState } from "react";
import StaggeredMenu from "./StaggeredMenu";

const menuItems = [
  {
    label: "Projects",
    ariaLabel: "Go to projects section",
    link: "/#projects",
  },
  { label: "About", ariaLabel: "Go to about section", link: "/#about" },
  {
    label: "Tech Stack",
    ariaLabel: "Go to tech stack section",
    link: "/#tech-stack",
  },
  {
    label: "Experience",
    ariaLabel: "Go to experience section",
    link: "/#experience",
  },
  { label: "Contact", ariaLabel: "Go to contact section", link: "/#contact" },
];

const socialItems = [
  { label: "GitHub", link: "https://github.com/yourhandle" },
  { label: "LinkedIn", link: "https://linkedin.com/in/yourhandle" },
];

const StaggeredNav: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        colors={["#B19EEF", "#5227FF"]}
        logoUrl="/logos/Logo.svg"
        accentColor="#ff6b6b"
        onMenuClose={toggleMenu}
        menuButtonColor="#fff"
        openMenuButtonColor="#111"
      />
    </>
  );
};

export default StaggeredNav;
