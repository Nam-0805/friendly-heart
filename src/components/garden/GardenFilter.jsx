import { Bookmark, Check, Leaf } from "lucide-react";
import { useLanguage } from "@/language/LanguageContext";

// ตัวเลือกแปลงดอกไม้: จอใหญ่เป็นเสาป้ายไม้ (Signpost) / มือถือเป็นแถวปุ่มเลื่อนซ้ายขวา (Pills)
// สองแบบรับ props เหมือนกัน และ GardenPage เลือกแสดงตามขนาดจอ

export function SignpostFilter({ options, selected, onSelect }) {
  const { t } = useLanguage();
  return (
    <div role="group" aria-labelledby="signpost-title">
      <p id="signpost-title" className="mb-2 flex items-center justify-center gap-1.5 font-hand font-bold">
        <Leaf className="size-4.5 text-leaf" aria-hidden="true" /> {t("เดินชมสวนทางนี้")}
      </p>
      <div className="relative flex flex-col items-center gap-3 pt-3.5 pb-12">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-3.5 -translate-x-1/2 rounded-full bg-soil"
        />
        {options.map((option, index) => {
          const isActive = option === selected;
          const pointsRight = index % 2 === 0; // ป้ายสลับชี้ขวา-ซ้าย และเอียงสลับกัน
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              aria-pressed={isActive}
              className={`relative w-48 rounded-lg drop-shadow-sm transition duration-200 hover:brightness-105 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${
                pointsRight ? "-rotate-[1.6deg]" : "rotate-[1.6deg]"
              }`}
            >
              {/* ตัดเป็นรูปลูกศรที่ชั้นใน กรอบตอนกด Tab ที่ปุ่มจึงไม่โดนตัดไปด้วย */}
              <span
                className={`flex min-h-12 items-center justify-center gap-1.5 font-hand font-semibold transition-colors ${
                  pointsRight
                    ? "[clip-path:polygon(0_0,92%_0,100%_50%,92%_100%,0_100%)]"
                    : "[clip-path:polygon(8%_0,100%_0,100%_100%,8%_100%,0_50%)]"
                } ${isActive ? "bg-sage-dark" : "bg-plank"}`}
              >
                {option === "ที่เก็บไว้" && <Bookmark className="size-4" aria-hidden="true" />}
                {t(option)}
                {isActive && <Check className="size-4" aria-hidden="true" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PillFilter({ options, selected, onSelect }) {
  const { t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t("เลือกแปลงดอกไม้")}
      className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none]"
    >
      {options.map((option) => {
        const isActive = option === selected;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            aria-pressed={isActive}
            className={`min-h-11 shrink-0 rounded-full border px-4.5 text-sm font-semibold ${
              isActive ? "border-leaf bg-sage" : "border-sage bg-surface"
            }`}
          >
            {t(option)}
          </button>
        );
      })}
    </div>
  );
}
