import { useState } from "react";
import { Heart, Shuffle } from "lucide-react";
import { getFlowerImage } from "@/data/flowers";
import { pickOther } from "@/lib/pickOther";
import { quotes } from "../data/quotes";
import Phrases from "./Phrases";
import { useLanguage } from "@/language/LanguageContext";

function QuoteCard() {
  const { t } = useLanguage();
  const [quote, setQuote] = useState(quotes[0]);

  return (
    <div className="flex h-full flex-col rounded-[2rem] bg-berry-light p-5 shadow-sm sm:p-7">
      <h3 className="flex items-center gap-2 font-hand text-xl font-bold text-berry">
        <Heart className="size-5 shrink-0 fill-current" aria-hidden="true" /> {t("การ์ดกำลังใจวันนี้")}
      </h3>

      <div
        aria-live="polite"
        className="mt-4 grid min-h-60 flex-1 place-items-center rounded-3xl bg-surface/90 p-6 text-center"
      >
        {/* key เปลี่ยน = วาดใหม่ ข้อความใหม่จึงค่อย ๆ ปรากฏทุกครั้งที่สุ่ม */}
        <div key={quote} className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:zoom-in-95">
          <img src={getFlowerImage("cosmos")} alt="" className="mx-auto size-11" />
          <p className="mt-3 font-hand text-2xl leading-normal font-bold text-balance text-leaf">
            <Phrases text={t(quote)} />
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setQuote(pickOther(quotes, quote))}
        className="mx-auto mt-4 flex min-h-12 items-center gap-2 rounded-full bg-[#C2417C] px-6 font-hand text-[17px] font-bold text-white transition hover:bg-[#AE346B] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
      >
        <Shuffle className="size-4.5" aria-hidden="true" /> {t("สุ่มการ์ดใหม่")}
      </button>
    </div>
  );
}

export default QuoteCard;
