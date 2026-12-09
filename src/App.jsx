import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import MoodSection from "./components/MoodSection";
import BreakSection from "./components/BreakSection";
import ArticleSection from "./components/ArticleSection";

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <main className="bg-page">
        <MoodSection />
        <BreakSection />
        <ArticleSection />
      </main>
    </>
  );
}

export default App;
