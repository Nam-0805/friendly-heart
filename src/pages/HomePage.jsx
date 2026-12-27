import HeroSection from "@/components/HeroSection";
import MoodSection from "@/components/MoodSection";
import BreakSection from "@/components/BreakSection";
import ArticleSection from "@/components/ArticleSection";
import FlowerScatter from "@/components/garden/FlowerScatter";

// แถบดอกไม้เต็มความกว้างจอ: จอใหญ่ใช้ดอกเยอะ มือถือใช้น้อยลง จะได้ไม่แน่นเกินไป
function FlowerBand({ seed }) {
  return (
    <>
      <FlowerScatter count={70} seed={seed} className="inset-x-0 bottom-4 hidden h-20 md:block" />
      <FlowerScatter count={26} seed={seed} className="inset-x-0 bottom-4 h-16 md:hidden" />
    </>
  );
}

// หน้าแรกของเว็บ (NavBar กับ Footer อยู่ใน Layout แล้ว)
function HomePage() {
  return (
    <>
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

        {/* พักใจ: พื้นหลังเปลี่ยนสีตามจังหวะหายใจ จึงอยู่ใน BreakSection */}
        <BreakSection />

        {/* บทความ: ดอกไม้โปรยบาง ๆ ตามขอบซ้าย-ขวา (เฉพาะจอกว้างที่มีที่ว่างข้างการ์ด) */}
        <div className="relative overflow-hidden bg-articles">
          <FlowerScatter count={26} seed={6} className="inset-y-10 left-0 hidden w-36 xl:block" />
          <FlowerScatter count={26} seed={7} className="inset-y-10 right-0 hidden w-36 xl:block" />
          {/* แถบดอกไม้ก่อนถึงท้ายเว็บ */}
          <FlowerBand seed={8} />
          <ArticleSection />
        </div>
      </main>
    </>
  );
}

export default HomePage;
