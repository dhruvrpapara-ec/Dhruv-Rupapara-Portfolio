import { MotionConfig } from "framer-motion";
import { Preloader } from "./ui/Preloader";
import { CustomCursor } from "./ui/CustomCursor";
import { Navbar } from "./navigation/Navbar";
import { HeroSection } from "./hero/HeroSection";
import { ImageMarquee } from "./ui/ImageMarquee";
import { AboutSection } from "./about/AboutSection";
import { JourneySection } from "./journey/JourneySection";
import { AcademicJourneySection } from "./education/AcademicJourneySection";
import { ProjectsSection } from "./projects/ProjectsSection";
import { AchievementsSection } from "./achievements/AchievementsSection";
import { SkillsSection } from "./skills/SkillsSection";
import { ContactSection } from "./contact/ContactSection";

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080E1B] text-white">
        <Preloader />
        <CustomCursor />
        <Navbar />
        <main className="relative w-full overflow-x-hidden">
          <HeroSection />
          <ImageMarquee />
          <AboutSection />
          <JourneySection />
          <AcademicJourneySection />
          <ProjectsSection />
          <AchievementsSection />
          <SkillsSection />
        </main>
        <ContactSection />
      </div>
    </MotionConfig>
  );
}
