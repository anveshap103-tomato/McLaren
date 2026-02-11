"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import SpeedtailScrollCanvas from "@/components/SpeedtailScrollCanvas";
import SpeedtailExperience from "@/components/SpeedtailExperience";
import { SpecsGrid, Features, Footer } from "@/components/PlaceholderSections";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen text-white">
      <Navbar />

      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <SpeedtailScrollCanvas scrollYProgress={scrollYProgress} className="z-0" />
          <SpeedtailExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      <div className="relative z-20 bg-pagani-black">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
