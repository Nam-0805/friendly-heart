import { useState } from "react";
import { flowers, getFlowerImage, getFlowerName } from "@/data/flowers";
import FlowerPages from "./FlowerPages";
import { useLanguage } from "@/language/LanguageContext";

// เลือกดอกไม้ประจำตัว: ยังไม่เลือก = แสดงดอกให้เลือก / เลือกแล้ว = ย่อเหลือดอกเดียว กดเปลี่ยนได้
function FlowerPicker({ flowerId, onSelect }) {
  const { t } = useLanguage();
  const [isChoosing, setIsChoosing] = useState(!flowerId);
  const [justPicked, setJustPicked] = useState(false);

  function handleSelect(id) {
    onSelect(id);
    setIsChoosing(false);
    setJustPicked(true); // ปุ่มที่เพิ่งกดหายไป จึงย้าย focus ไปปุ่ม "เปลี่ยนดอก" ให้คนใช้คีย์บอร์ด
  }

  if (!isChoosing) {
    return (
      <section
        id="my-flower"
        aria-label={t("ดอกไม้ประจำตัวคุณ")}
        className="flex scroll-mt-20 items-center gap-4 rounded-3xl bg-surface p-5 shadow-sm"
      >
        <img
          src={getFlowerImage(flowerId)}
          alt=""
          className="size-15 shrink-0 rounded-full bg-sage-light object-contain p-1"
        />
        <div className="min-w-0 flex-1">
          <p className="font-hand text-lg font-bold">{t(getFlowerName(flowerId))}</p>
          <p className="text-sm text-cocoa-soft">{t("ทุกเรื่องที่คุณปลูกจะเป็นดอกนี้")}</p>
        </div>
        <button
          type="button"
          autoFocus={justPicked}
          onClick={() => setIsChoosing(true)}
          className="min-h-11 shrink-0 rounded-full border border-sage-dark bg-surface px-4 text-sm font-semibold hover:bg-sage-light"
        >
          {t("เปลี่ยนดอก")}
        </button>
      </section>
    );
  }

  return (
    <section
      id="my-flower"
      aria-labelledby="my-flower-title"
      className="scroll-mt-20 rounded-3xl bg-surface p-5 shadow-sm md:p-6"
    >
      <h2 id="my-flower-title" className="font-hand text-xl font-bold">
        {t("เลือกดอกไม้ประจำตัวคุณ")}
      </h2>
      <p className="mt-0.5 text-[15px] leading-relaxed text-cocoa-soft">
        {t("ทุกเรื่องที่คุณปลูกจะบานเป็นดอกนี้ในทุ่ง เปลี่ยนทีหลังได้")}{" "}
        <span className="whitespace-nowrap">{t("มี {count} ดอก เลื่อนดูได้", { count: flowers.length })}</span>
      </p>
      <FlowerPages flowerId={flowerId} onSelect={handleSelect} />
    </section>
  );
}

export default FlowerPicker;
