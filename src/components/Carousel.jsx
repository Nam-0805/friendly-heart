import { Children } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCarousel } from "@/lib/useCarousel";
import { useLanguage } from "@/language/LanguageContext";

// แถวการ์ดแนวนอน: ปัดด้วยนิ้ว เลื่อนด้วยทัชแพด หรือกดลูกศรก็ได้
function Carousel({ label, children }) {
  const { t } = useLanguage();
  const { trackRef, scroll, checkScroll, scrollByStep } = useCarousel();

  // ขอบจางเฉพาะฝั่งที่ยังมีการ์ดซ่อนอยู่
  const mask = `linear-gradient(to right, ${scroll.left ? "transparent" : "black"}, black var(--fade), black calc(100% - var(--fade)), ${
    scroll.right ? "transparent" : "black"
  })`;

  const arrows = [
    { side: "left", direction: -1, name: t("เลื่อนไปการ์ดก่อนหน้า"), Icon: ChevronLeft, place: "md:left-0 md:-translate-x-1/2" },
    { side: "right", direction: 1, name: t("เลื่อนไปการ์ดถัดไป"), Icon: ChevronRight, place: "md:right-0 md:translate-x-1/2" },
  ];

  return (
    <div role="group" aria-label={label} className="relative">
      <div
        ref={trackRef}
        onScroll={checkScroll}
        style={{ maskImage: mask }}
        className="relative -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 py-3 [--fade:20px] [scrollbar-width:none] motion-safe:scroll-smooth sm:gap-6 md:mx-0 md:px-0 md:[--fade:72px]"
      >
        {Children.map(children, (card) => (
          <div className="w-[82vw] max-w-[360px] shrink-0 snap-center">{card}</div>
        ))}
      </div>

      {/* มือถือ: ปุ่มอยู่ใต้การ์ด / จอใหญ่: ลอยทับขอบซ้าย-ขวา */}
      <div className="mt-3 flex justify-center gap-4 md:mt-0">
        {arrows.map(({ side, direction, name, Icon, place }) => (
          // ใช้ aria-disabled แทน disabled คนที่ใช้คีย์บอร์ดจะได้ไม่หลุดโฟกัสตอนเลื่อนจนสุด
          <button
            key={side}
            type="button"
            aria-label={name}
            aria-disabled={!scroll[side]}
            onClick={() => scroll[side] && scrollByStep(direction)}
            className={`grid size-12 place-items-center rounded-full bg-surface text-leaf shadow-md transition md:absolute md:top-1/2 md:-translate-y-1/2 ${place} ${
              scroll[side] ? "hover:bg-sage-light motion-safe:active:scale-95" : "cursor-default opacity-40"
            }`}
          >
            <Icon className="size-6" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
