"use client";

import React from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import StaggeredNav from "./StaggeredNav";
import Header from "./Header";

const ResponsiveNav: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return isMobile ? <StaggeredNav /> : <Header />;
};

export default ResponsiveNav;
