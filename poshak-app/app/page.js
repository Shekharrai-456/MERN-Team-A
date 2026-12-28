
import HeroBanner from "@/components/home/HeroBanner";
import CategorySection from "@/components/home/CategorySection";
import TrendingSection from "@/components/home/TrendingSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      <HeroBanner />
      <CategorySection />
      <TrendingSection />
    </main>
  );
}
