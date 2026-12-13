import { useEffect, useState } from "react";
import Cursor from "./Cursor";
import Navbar from "./Navbar";
import SocialIcons from "./sections/SocialIcons";
import LandingSection from "./sections/LandingSection";
import AboutSection from "./sections/AboutSection";
import WhatIDo from "./sections/WhatIDo";
import CareerSection from "./sections/CareerSection";
import WorkSection from "./sections/WorkSection";
import TechStack from "./sections/TechStack";
import CtaSection from "./sections/CtaSection";
import ContactSection from "./sections/ContactSection";
import { animateReveal } from "../lib/animateReveal";
import SEO from "./SEO";
import { can3D } from "../lib/gpu";
import "../styles/MainContainer.css";

// Home page shell. `children` holds the lazily-loaded 3D character, which is
// only mounted on desktop (> 1024px, non-mobile).
export default function MainContainer({ children }) {
  const [isDesktop, setIsDesktop] = useState(() => can3D());
  const [isMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const onResize = () => {
      animateReveal();
      setIsDesktop(can3D());
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isDesktop]);

  return (
    <div className="container-main">
      <SEO
        title="AE Agency — Web Development Agency in Rabat, Morocco"
        description="AE Agency — web development agency based in Rabat, Morocco. We build modern, fast websites and web apps with React, Next.js, TypeScript, Node.js and PostgreSQL. Available for projects in Morocco and worldwide."
        path="/"
      />
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktop && !isMobile && children}
      <div className="container-main">
        <LandingSection />
        <AboutSection />
        <WhatIDo />
        <CareerSection />
        <WorkSection />
        <TechStack />
        <CtaSection />
        <ContactSection />
      </div>
    </div>
  );
}
