"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import GetInTouch from "@/components/GetInTouch";

//for the refresh to get back to hero page
export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-[#020617] text-white">
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <GetInTouch />
    </main>
  );
}