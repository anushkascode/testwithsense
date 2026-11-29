import { Footer } from "@/src/components/landing/Footer";
import { FoundingTeam } from "@/src/components/landing/FoundingTeam";
import { Hero } from "@/src/components/landing/Hero";
import { HowItWorks } from "@/src/components/landing/HowItWorks";
import { Navbar } from "@/src/components/landing/Navbar";
import { Questions } from "@/src/components/landing/Questions";
import { WhatComesBack } from "@/src/components/landing/WhatComesBack";

export default function Home() {
  return (
    <>
      {/* Lives outside <main> so it stays sticky for the whole page, not just the hero. */}
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <HowItWorks />
        <WhatComesBack />
        <FoundingTeam />
        <Questions />
      </main>
      <Footer />
    </>
  );
}
