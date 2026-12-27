import ActivitySection from "@/components/ActivitySection";
import FeaturedArticles from "@/components/FeaturedArticles";
import GardenNumbers from "@/components/GardenNumbers";
import HeroSection from "@/components/HeroSection";
import LatestStories from "@/components/LatestStories";
import MoodSection from "@/components/MoodSection";
import PetalTrail from "@/components/PetalTrail";
import PickCardSection from "@/components/PickCardSection";

// หน้าแรกของเว็บ (NavBar กับ Footer อยู่ใน Layout แล้ว)
function HomePage() {
  return (
    <main className="relative bg-garden">
      <PetalTrail />
      <HeroSection />
      <GardenNumbers />
      <MoodSection />
      <ActivitySection />
      <LatestStories />
      <PickCardSection />
      <FeaturedArticles />
    </main>
  );
}

export default HomePage;
