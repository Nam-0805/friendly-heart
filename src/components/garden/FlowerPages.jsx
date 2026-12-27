import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { flowers } from "@/data/flowers";
import { useCarousel } from "@/lib/useCarousel";
import { useLanguage } from "@/language/LanguageContext";

const PER_PAGE = 8;
// แบ่งดอกไม้เป็นหน้า หน้าละ 8 ดอก
const pages = [];
for (let i = 0; i < flowers.length; i += PER_PAGE) pages.push(flowers.slice(i, i + PER_PAGE));

const arrowClass =
  "grid size-11 place-items-center rounded-full bg-sage-light text-leaf transition hover:bg-sage aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-sage-light";

// ดอกไม้ให้เลือกแบบเลื่อนทีละหน้า: ปัดด้วยนิ้ว หรือกดลูกศร
function FlowerPages({ flowerId, onSelect }) {
  const { t } = useLanguage();
  const { trackRef, scroll, checkScroll, scrollByStep } = useCarousel();

  // กด "เปลี่ยนดอก" แล้วเปิดมาที่หน้าของดอกเดิมเลย ไม่ต้องเลื่อนหา
  useEffect(() => {
    const page = pages.findIndex((list) => list.some((flower) => flower.id === flowerId));
    const track = trackRef.current;
    if (page > 0) track.scrollTo({ left: track.clientWidth * page, behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- ทำแค่ครั้งแรกที่เปิด
  }, []);

  return (
    <div role="group" aria-labelledby="my-flower-title" className="mt-3">
      <div
        ref={trackRef}
        onScroll={checkScroll}
        className="relative -mx-1 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {pages.map((list) => (
          <div
            key={list[0].id}
            className="grid w-full shrink-0 snap-start grid-cols-4 gap-2 px-1 py-1.5 md:gap-2.5"
          >
            {list.map((flower) => {
              const isSelected = flower.id === flowerId;
              return (
                <button
                  key={flower.id}
                  type="button"
                  onClick={() => onSelect(flower.id)}
                  aria-pressed={isSelected}
                  className={`flex min-w-0 flex-col items-center gap-1 rounded-2xl border-2 px-0.5 pt-3 pb-2.5 text-[11px] transition motion-safe:hover:-translate-y-1 min-[375px]:text-xs sm:text-[15px] ${
                    isSelected
                      ? "border-leaf bg-sage font-semibold"
                      : "border-transparent bg-sage-light/80 hover:bg-sage-light"
                  }`}
                >
                  <img src={flower.image} alt="" className="size-14 object-contain sm:size-19" />
                  {t(flower.name)}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label={t("ดอกไม้หน้าก่อน")}
          aria-disabled={!scroll.left}
          onClick={() => scroll.left && scrollByStep(-1)}
          className={arrowClass}
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div className="flex gap-2" aria-hidden="true">
          {pages.map((list, index) => (
            <span
              key={list[0].id}
              className={`h-2.5 rounded-full transition-all ${
                index === scroll.page ? "w-6 bg-fern" : "w-2.5 bg-sage"
              }`}
            />
          ))}
        </div>
        <p role="status" className="sr-only">
          {t("หน้า {page} จาก {total}", { page: scroll.page + 1, total: pages.length })}
        </p>
        <button
          type="button"
          aria-label={t("ดอกไม้หน้าถัดไป")}
          aria-disabled={!scroll.right}
          onClick={() => scroll.right && scrollByStep(1)}
          className={arrowClass}
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default FlowerPages;
