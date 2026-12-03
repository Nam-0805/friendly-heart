import { useState } from "react";
import FlowerBackground from "./FlowerBackground";

function HeroSection() {
  const [bloomKey, setBloomKey] = useState(0);

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-cream px-6 pt-24 pb-20 text-center">
      <FlowerBackground key={bloomKey} />

      {/* ข้อความ */}
      <div className="relative z-10 flex flex-col items-center gap-6 [text-shadow:0_1px_14px_rgba(255,246,220,.95)]">
        <h1 className="font-hand text-4xl font-semibold leading-[1.4] sm:text-6xl md:leading-[1.3] lg:text-7xl xl:text-8xl">
          take a deep breath,
          <br />
          <span className="rounded-2xl bg-butter px-4 [box-decoration-break:clone]">
            good things are growing
          </span>
        </h1>
        <p className="text-lg text-cocoa-soft md:text-2xl">
          สูดหายใจเข้าลึก ๆ นะ สิ่งดี ๆ กำลังค่อย ๆ เติบโต
        </p>

        {/* ปุ่ม */}
        <div className="mt-4 flex w-full max-w-[300px] flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="#articles"
            className="rounded-full border border-rose bg-rose px-9 py-4 text-lg font-semibold text-white hover:bg-rose/90 md:text-xl"
          >
            อ่านเรื่องฮีลใจ
          </a>
          <a
            href="#breathe"
            className="rounded-full border border-sage-dark bg-white/70 px-9 py-4 text-lg hover:bg-white md:text-xl"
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
        className="absolute right-4 bottom-4 z-10 flex h-12 items-center gap-2 rounded-full border border-cocoa/25 bg-white/75 px-4 hover:bg-white md:right-8 md:bottom-8 md:px-5 md:text-lg"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span className="hidden sm:inline">บานอีกครั้ง</span>
      </button>
    </section>
  );
}

export default HeroSection;