import HeroSection from "@/modules/home/HeroSection";
import HomeToolsSection from "@/modules/home/HomeToolsSection";

export default function HomePage() {
  return (
    <main className="bg-[var(--background)]">
      <HeroSection />
      <HomeToolsSection />
    </main>
  );
}
