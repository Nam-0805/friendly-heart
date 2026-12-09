import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ArticleSection from "./components/ArticleSection";

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <main className="bg-page">
        <ArticleSection />
      </main>
    </>
  );
}

export default App;
