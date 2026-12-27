import { useBreathing } from "@/lib/useBreathing";
import { animals } from "@/data/companions";
import { flowers } from "@/data/flowers";
import BreathingCard from "./BreathingCard";
import Carousel from "./Carousel";
import CompanionCard from "./CompanionCard";
import FlowerScatter from "./garden/FlowerScatter";
import GroundingCard from "./GroundingCard";
import QuoteCard from "./QuoteCard";
import { useLanguage } from "@/language/LanguageContext";

// สีพื้นหลังของแต่ละจังหวะหายใจ
const phaseColors = {
  inhale: "from-sky-in-top to-sky-in-end", // ครีม
  hold: "from-sky-hold-top to-sky-hold-end", // เขียวอ่อน
  exhale: "from-sky-out-top to-sky-out-end", // ชมพูพีช
  rest: "from-sky-rest-top to-sky-rest-end", // ชมพูอมม่วง
};

function BreakSection() {
  const { t } = useLanguage();
  const breathing = useBreathing(); // อยู่ตรงนี้เพราะทั้งพื้นหลังและวงกลมต้องรู้จังหวะเดียวกัน

  return (
    <div className="relative isolate overflow-hidden bg-break">
      {/* วางสีครบทั้ง 4 จังหวะซ้อนกัน แล้วเปลี่ยนแค่ความโปร่งใส สีจึงค่อย ๆ กลืนกัน (gradient เปลี่ยนตรง ๆ จะกระโดด)
          mask ทำให้ขอบบน-ล่างจางหาย ต่อกับ section ข้าง ๆ ได้เนียน */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_140px,black_calc(100%-140px),transparent)]"
      >
        {Object.entries(phaseColors).map(([phase, colors]) => (
          <div
            key={phase}
            className={`absolute inset-0 bg-linear-to-b transition-opacity duration-[2500ms] ease-in-out ${colors} ${
              breathing.phase === phase ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* กองดอกไม้ที่มุมทั้ง 4 (มือถือเหลือแค่มุมล่าง ไม่ให้ชนหัวข้อ) */}
      <FlowerScatter count={18} seed={2} className="top-6 left-0 hidden h-24 w-24 sm:block" />
      <FlowerScatter count={18} seed={3} className="top-8 right-0 hidden h-24 w-24 sm:block" />
      <FlowerScatter count={38} seed={4} className="bottom-4 left-0 h-24 w-24 sm:h-44 sm:w-40" />
      <FlowerScatter count={38} seed={5} className="right-0 bottom-4 h-24 w-24 sm:h-44 sm:w-40" />

      <section id="breathe" className="relative mx-auto max-w-6xl scroll-mt-16 px-6 pt-16 pb-28 sm:pb-24">
        <div className="text-center">
          <h1 className="font-hand text-4xl leading-tight font-bold text-leaf md:text-[56px]">
            {t("มุมพักใจ 1 นาที")}
          </h1>
          <p className="mt-3 text-cocoa-soft">{t("ทำได้ทุกที่ ไม่ต้องสมัครสมาชิก")}</p>
        </div>

        {/* บน: วงกลมหายใจ / ล่าง: การ์ดแนวนอน เลื่อนดูได้ */}
        <div className="mx-auto mt-9 max-w-2xl">
          <BreathingCard breathing={breathing} />
        </div>
        <div className="mt-6">
          <Carousel label={t("การ์ดพักใจ")}>
            <GroundingCard />
            <QuoteCard />
            <CompanionCard
              title={t("เพื่อนสัตว์ของวันนี้")}
              question={t("วันนี้ใครจะมา เป็นเพื่อนคุณนะ")}
              friends={animals}
              theme="green"
            />
            <CompanionCard
              title={t("ดอกไม้ของวันนี้")}
              question={t("วันนี้ดอกไหน บานเพื่อคุณนะ")}
              friends={flowers}
              theme="purple"
            />
          </Carousel>
        </div>
      </section>
    </div>
  );
}

export default BreakSection;
