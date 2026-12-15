import BreathingCard from "./BreathingCard";
import GroundingCard from "./GroundingCard";
import QuoteCard from "./QuoteCard";

function BreakSection() {
  return (
    <section id="breathe" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <div className="text-center">
        <h2 className="font-hand text-3xl font-bold md:text-4xl">มุมพักใจ 1 นาที</h2>
        <p className="mt-2 text-sm text-cocoa-soft md:text-base">ทำได้ทุกที่ ไม่ต้องสมัครสมาชิก</p>
      </div>

      {/* ซ้าย: วงกลมหายใจ / ขวา: การ์ด 2 ใบซ้อนกัน */}
      <div className="mt-10 grid gap-6 md:grid-cols-[3fr_2fr]">
        <BreathingCard />
        <div className="flex flex-col gap-6">
          <GroundingCard />
          <QuoteCard />
        </div>
      </div>
    </section>
  );
}

export default BreakSection;
