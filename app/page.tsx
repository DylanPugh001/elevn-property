"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProblemMarquee from "@/components/ProblemMarquee";
import TrustBar from "@/components/TrustBar";
import Pain from "@/components/Pain";
import HowItWorks from "@/components/HowItWorks";
import Barriers from "@/components/Barriers";
import Cases from "@/components/Cases";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/components/useScrollReveal";

export default function Home() {
  useScrollReveal();

  return (
    <>
      <Nav />
      <Hero />
      <ProblemMarquee />
      <TrustBar />
      <Pain />
      <HowItWorks />
      <Barriers />
      <Cases />
      <Team />
      <Contact />
      <Footer />
    </>
  );
}
