import AnimatedBackground from "@/components/background/AnimatedBackground";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TimelineSection from "@/components/sections/TimelineSection";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      {/* Fixed animated background layers */}
      <AnimatedBackground />

      {/* Sticky navigation */}
      <Header />

      {/* Main content */}
      <main className="relative z-10 flex flex-col gap-24 pb-20">
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <TimelineSection />
      </main>

      {/* Footer + Contact */}
      <Footer />
    </div>
  );
}
