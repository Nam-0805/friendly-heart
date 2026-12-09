import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import MoodSection from "./components/MoodSection";
import BreakSection from "./components/BreakSection";
import ArticleSection from "./components/ArticleSection";
import GoodStoriesSection from "./components/GoodStoriesSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <main className="bg-page">
        <MoodSection />
        <BreakSection />
        <ArticleSection />
        <GoodStoriesSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
