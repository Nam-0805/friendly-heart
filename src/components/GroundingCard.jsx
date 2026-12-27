import { useState } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/language/LanguageContext";

// ขั้นตอนของเทคนิค 5-4-3-2-1
const steps = [
  { count: 5, title: "มองเห็น 5 อย่าง", text: "มองหาของที่เห็น 5 อย่าง เช่น สีของผนัง แสงที่หน้าต่าง" },
  { count: 4, title: "สัมผัส 4 อย่าง", text: "สัมผัส 4 อย่าง เช่น พื้นใต้เท้า ผ้าห่ม ขอบโต๊ะ" },
  { count: 3, title: "ได้ยิน 3 อย่าง", text: "ฟังเสียงที่ได้ยิน 3 อย่าง เช่น เสียงพัดลม เสียงนก" },
  { count: 2, title: "ได้กลิ่น 2 อย่าง", text: "ดมกลิ่น 2 อย่าง เช่น กลิ่นกาแฟ กลิ่นอากาศ" },
  { count: 1, title: "รับรส 1 อย่าง", text: "รับรสที่รู้สึก 1 อย่าง เช่น รสน้ำเปล่าในปาก" },
];

function GroundingCard() {
  const { t } = useLanguage();
  const [checked, setChecked] = useState([]); // เลข count ของข้อที่ติ๊กแล้ว เช่น [5, 4]

  // ติ๊กแล้วกดซ้ำ = เอาติ๊กออก
  function handleToggle(count) {
    setChecked(
      checked.includes(count) ? checked.filter((item) => item !== count) : [...checked, count]
    );
  }

  return (
    <div className="h-full rounded-[2rem] bg-honey-light p-5 shadow-sm sm:p-7">
      <h3 className="font-hand text-xl font-bold text-honey-dark">
        {t("กลับมาอยู่กับตอนนี้")} <span className="whitespace-nowrap">5-4-3-2-1</span>
      </h3>
      <p className="mt-1 text-sm text-cocoa-soft">{t("ทำทีละข้อช้า ๆ เจอแล้วกดติ๊กได้เลย ไม่ต้องรีบ")}</p>

      <div className="mt-4 flex flex-col gap-2.5">
        {steps.map(({ count, title, text }) => {
          const isChecked = checked.includes(count);
          return (
            <button
              key={count}
              type="button"
              onClick={() => handleToggle(count)}
              aria-pressed={isChecked}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] ${
                isChecked ? "bg-mint-light" : "bg-surface/85 hover:bg-surface"
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid size-9 shrink-0 place-items-center rounded-full font-hand text-lg font-bold transition-colors duration-300 ${
                  isChecked ? "bg-fern text-white" : "bg-honey text-honey-dark"
                }`}
              >
                {isChecked ? <Check className="size-5" /> : count}
              </span>
              <span className={isChecked ? "text-cocoa-soft line-through" : ""}>
                <span className="block text-[15px] font-semibold">{t(title)}</span>
                <span className="block text-[13px] leading-relaxed text-cocoa-soft">{t(text)}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p role="status" className="mt-4 text-center text-sm font-semibold text-honey-dark">
        {checked.length === steps.length
          ? t("ครบทั้ง 5 ข้อแล้ว กลับมาอยู่ตรงนี้ด้วยกันนะ")
          : t("ติ๊กแล้ว {checked} จาก {total} ข้อ", { checked: checked.length, total: steps.length })}
      </p>
    </div>
  );
}

export default GroundingCard;
