import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import FlowerBackground from "./FlowerBackground";

function HeroSection() {
  const [bloomKey, setBloomKey] = useState(0);

  return (
    <section className="relative flex min-h-[520px] flex-col items-center justify-center overflow-hidden bg-cream px-6 py-20 text-center">
      <FlowerBackground key={bloomKey} />

      {/* ข้อความ */}
      <div className="relative z-10 flex flex-col items-center gap-5 [text-shadow:0_1px_14px_rgba(255,246,220,.95)]">
        <p className="font-hand text-sm text-cocoa-soft md:text-base">
          พื้นที่พักใจ · a soft place for your feelings
        </p>

        <h1 className="font-hand text-4xl font-semibold leading-[1.4] sm:text-5xl lg:text-6xl">
          take a deep breath,
          <br />
          <span className="rounded-2xl bg-blush px-3">good things</span> are growing
        </h1>

        <p className="text-base text-cocoa-soft md:text-lg">
          สูดหายใจเข้าลึก ๆ นะ สิ่งดี ๆ กำลังค่อย ๆ เติบโต
        </p>

        {/* ปุ่ม */}
        <div className="mt-2 flex w-full max-w-[280px] flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="#breathe"
            className="flex items-center justify-center gap-2 rounded-full bg-sage px-7 py-3 font-semibold hover:bg-sage-dark"
          >
            พักใจ 1 นาที <ArrowRight className="size-4" />
          </a>
          <a
            href="#mood"
            className="flex items-center justify-center rounded-full border border-sage-dark bg-white/80 px-7 py-3 font-semibold hover:bg-white"
          >
            เลือกตามความรู้สึก
          </a>
        </div>
      </div>

      {/* ปุ่มให้ดอกไม้บานอีกครั้ง */}
      <button
        type="button"
        onClick={() => setBloomKey(bloomKey + 1)}
        aria-label="ให้ดอกไม้บานอีกครั้ง"
        className="absolute right-4 bottom-4 z-10 flex size-10 items-center justify-center rounded-full border border-cocoa/20 bg-white/80 hover:bg-white md:right-8 md:bottom-8"
      >
        <RotateCcw className="size-4" />
      </button>
    </section>
  );
}

export default HeroSection;