import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import MoodSection from "./components/MoodSection";
import ArticleSection from "./components/ArticleSection";

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <main className="bg-page">
        <MoodSection />
        <ArticleSection />
      </main>
    </>
  );
}

export default App;
