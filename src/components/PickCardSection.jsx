import { useState } from "react";
import { Shuffle } from "lucide-react";
import { getFlowerImage } from "@/data/flowers";
import { quotes } from "@/data/quotes";
import { useLanguage } from "@/language/LanguageContext";
import Phrases from "./Phrases";

const cardFlowers = ["cosmos", "daisy", "tulip"]; // ดอกบนหลังการ์ด 1 ดอก = การ์ด 1 ใบ

// หยิบข้อความมาให้ครบทุกใบ โดยไม่ซ้ำกันเอง
function drawQuotes() {
  const deck = [...quotes];
  return cardFlowers.map(() => deck.splice(Math.floor(Math.random() * deck.length), 1)[0]);
}

// "การ์ดกำลังใจสุ่ม": คว่ำไว้ 3 ใบ จิ้มใบไหนใบนั้นเปิด
function PickCardSection() {
  const { t } = useLanguage();
  const [cards, setCards] = useState(drawQuotes);
  const [openCards, setOpenCards] = useState([]); // ลำดับของใบที่เปิดแล้ว เช่น [0, 2]

  function handleShuffle() {
    setCards(drawQuotes());
    setOpenCards([]);
  }

  return (
    <section aria-labelledby="pick-title" className="mx-auto max-w-4xl px-6 pt-14 pb-4 text-center md:pt-20">
      <h2 id="pick-title" className="font-hand text-3xl font-bold md:text-5xl">
        {t("การ์ดกำลังใจสุ่ม")}
      </h2>
      <p className="mt-3 text-cocoa-soft md:text-lg">{t("จิ้มการ์ดหนึ่งใบที่ใจเรียกร้องดูสิ")}</p>

      <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
        {cards.map((quote, index) => {
          const isOpen = openCards.includes(index);
          return (
            <button
              key={cardFlowers[index]}
              type="button"
              onClick={() => !isOpen && setOpenCards((opened) => [...opened, index])}
              aria-label={isOpen ? undefined : t("เปิดการ์ดใบที่ {number}", { number: index + 1 })}
              className={`grid min-h-44 place-items-center rounded-[2rem] border-2 border-dashed border-heart-fill bg-linear-to-br from-blush via-peach to-sage-light p-5 transition duration-300 sm:min-h-80 ${
                isOpen
                  ? "cursor-default"
                  : "hover:shadow-[0_10px_30px_rgb(84_102_64/0.18)] motion-safe:hover:-translate-y-2"
              }`}
            >
              {/* key เปลี่ยน = วาดใหม่ ข้อความจึงค่อย ๆ ปรากฏตอนเปิด */}
              <span
                key={isOpen ? "front" : "back"}
                aria-live="polite"
                className="flex flex-col items-center motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:zoom-in-90"
              >
                <img src={getFlowerImage(cardFlowers[index])} alt="" className={isOpen ? "size-10" : "size-14"} />
                <span className="mt-3 font-hand text-xl leading-normal font-bold text-balance text-rose">
                  {isOpen ? <Phrases text={t(quote)} /> : t("สำหรับเธอ")}
                </span>
                {!isOpen && (
                  <span aria-hidden="true" className="mt-2 flex gap-2">
                    <span className="size-2.5 rounded-full bg-heart" />
                    <span className="size-2.5 rounded-full bg-apricot" />
                    <span className="size-2.5 rounded-full bg-sage-dark" />
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* จองที่ไว้เสมอ ปุ่มโผล่มาแล้วหน้าเว็บจะได้ไม่ขยับ */}
      <div className="mt-6 min-h-12">
        {openCards.length > 0 && (
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-surface px-6 font-hand text-[17px] font-bold text-leaf shadow-sm transition hover:bg-sage-light motion-safe:hover:-translate-y-0.5"
          >
            <Shuffle className="size-4.5" aria-hidden="true" /> {t("สุ่มการ์ดใหม่")}
          </button>
        )}
      </div>
    </section>
  );
}

export default PickCardSection;
