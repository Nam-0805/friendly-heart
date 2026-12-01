import { useState } from "react";
import FlowerBackground from "./FlowerBackground";

function HeroSection() {
  const [bloomKey, setBloomKey] = useState(0);

  return (
    <section className="relative flex min-h-[680px] flex-col items-center overflow-hidden bg-cream px-6 pt-32 text-center md:min-h-[760px] md:pt-[150px]">
      <FlowerBackground key={bloomKey} />

      {/* ข้อความ */}
      <div className="relative z-10 flex flex-col items-center gap-[18px] [text-shadow:0_1px_14px_rgba(255,246,220,.95)]">
        <h1 className="font-hand text-[31px] font-semibold leading-[1.4] sm:text-5xl md:leading-[1.3] lg:text-6xl">
          take a deep breath,
          <br />
          <span className="rounded-[14px] bg-butter px-3.5 [box-decoration-break:clone]">
            good things are growing
          </span>
        </h1>
        <p className="text-base text-cocoa-soft md:text-[19px]">
          สูดหายใจเข้าลึก ๆ นะ สิ่งดี ๆ กำลังค่อย ๆ เติบโต
        </p>

        {/* ปุ่ม */}
        <div className="mt-2.5 flex w-full max-w-[280px] flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="#articles"
            className="rounded-full border border-rose bg-rose px-7 py-3.5 font-semibold text-white hover:bg-rose/90 md:text-[17px]"
          >
            อ่านเรื่องฮีลใจ
          </a>
          <a
            href="#breathe"
            className="rounded-full border border-sage-dark bg-white/70 px-[26px] py-3.5 hover:bg-white md:text-[17px]"
          >
            พักหายใจ 1 นาที
          </a>
        </div>
      </div>

      {/* ปุ่มให้ดอกไม้บานอีกครั้ง */}
      <button
        type="button"
        onClick={() => setBloomKey(bloomKey + 1)}
        aria-label="ให้ดอกไม้บานอีกครั้ง"
        className="absolute right-4 bottom-4 z-10 flex h-11 items-center gap-2 rounded-full border border-cocoa/25 bg-white/75 px-3 text-[15px] hover:bg-white md:right-6 md:bottom-6 md:px-[18px]"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span className="hidden sm:inline">บานอีกครั้ง</span>
      </button>
    </section>
  );
}

export default HeroSection;