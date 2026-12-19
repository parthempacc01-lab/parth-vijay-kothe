import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { EngineeringDeepDive } from "@/components/sections/EngineeringDeepDive";
import { TechStack } from "@/components/sections/TechStack";
import { CodingProfiles } from "@/components/sections/CodingProfiles";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <FeaturedProjects />
        <EngineeringDeepDive />
        <TechStack />
        <CodingProfiles />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
