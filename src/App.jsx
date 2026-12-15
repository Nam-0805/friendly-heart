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
      {/* แต่ละ section ห่อด้วย div พื้นหลังเต็มความกว้างจอ
          (ตัว section เองกว้างแค่ max-w-6xl จึงใส่พื้นหลังตรงนั้นไม่ได้) */}
      <main>
        <div className="bg-mood">
          <MoodSection />
        </div>
        <div className="bg-break">
          <BreakSection />
        </div>
        <div className="bg-articles">
          <ArticleSection />
        </div>
        <div className="bg-stories">
          <GoodStoriesSection />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
