import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import MoodSection from "./components/MoodSection";
import BreakSection from "./components/BreakSection";
import ArticleSection from "./components/ArticleSection";
import GoodStoriesSection from "./components/GoodStoriesSection";
import Footer from "./components/Footer";
import FlowerScatter from "./components/garden/FlowerScatter";

// แถบดอกไม้เต็มความกว้างจอ: จอใหญ่ใช้ดอกเยอะ มือถือใช้น้อยลง จะได้ไม่แน่นเกินไป
function FlowerBand({ seed }) {
  return (
    <>
      <FlowerScatter count={70} seed={seed} className="inset-x-0 bottom-4 hidden h-20 md:block" />
      <FlowerScatter count={26} seed={seed} className="inset-x-0 bottom-4 h-16 md:hidden" />
    </>
  );
}

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      {/* แต่ละ section ห่อด้วย div พื้นหลังเต็มความกว้างจอ
          (ตัว section เองกว้างแค่ max-w-6xl จึงใส่พื้นหลังตรงนั้นไม่ได้)
          ดอกไม้ทุกจุดอยู่หลังเนื้อหา ส่วน overflow-hidden ตัดดอกที่ล้นขอบจอ ไม่ให้เกิดแถบเลื่อนแนวนอน */}
      <main>
        {/* ความรู้สึก: แถบดอกไม้ใต้ปุ่มอารมณ์ */}
        <div className="relative overflow-hidden bg-mood">
          <FlowerBand seed={1} />
          <MoodSection />
        </div>

        {/* พักใจ: กองดอกไม้ที่มุมทั้ง 4 (มือถือเหลือแค่มุมล่าง ไม่ให้ชนหัวข้อ) */}
        <div className="relative overflow-hidden bg-break">
          <FlowerScatter count={18} seed={2} className="top-6 left-0 hidden h-24 w-24 sm:block" />
          <FlowerScatter count={18} seed={3} className="top-8 right-0 hidden h-24 w-24 sm:block" />
          <FlowerScatter count={38} seed={4} className="bottom-4 left-0 h-32 w-24 sm:h-44 sm:w-40" />
          <FlowerScatter count={38} seed={5} className="right-0 bottom-4 h-32 w-24 sm:h-44 sm:w-40" />
          <BreakSection />
        </div>

        {/* บทความ: ดอกไม้โปรยบาง ๆ ตามขอบซ้าย-ขวา (เฉพาะจอกว้างที่มีที่ว่างข้างการ์ด) */}
        <div className="relative overflow-hidden bg-articles">
          <FlowerScatter count={26} seed={6} className="inset-y-10 left-0 hidden w-36 xl:block" />
          <FlowerScatter count={26} seed={7} className="inset-y-10 right-0 hidden w-36 xl:block" />
          <ArticleSection />
        </div>

        {/* สวนเรื่องดี ๆ: แถบดอกไม้ก่อนถึงท้ายเว็บ */}
        <div className="relative overflow-hidden bg-stories">
          <FlowerBand seed={8} />
          <GoodStoriesSection />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
