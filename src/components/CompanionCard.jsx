import { useState } from "react";
import { Shuffle } from "lucide-react";
import { pickOther } from "@/lib/pickOther";
import Phrases from "./Phrases";
import { useLanguage } from "@/language/LanguageContext";

// สีของการ์ดแต่ละแบบ
const themes = {
  green: { card: "bg-[#DCEBD0]", title: "text-leaf", button: "bg-fern hover:bg-[#548048]" },
  purple: { card: "bg-[#E6DDF3]", title: "text-[#5B4387]", button: "bg-[#7A5FB0] hover:bg-[#694F9D]" },
};

// การ์ดสุ่มเพื่อนของวันนี้ ใช้ได้ทั้งสัตว์และดอกไม้ ต่างกันแค่ข้อมูลที่ส่งเข้ามา
function CompanionCard({ title, question, friends, theme }) {
  const { t } = useLanguage();
  const [friend, setFriend] = useState(null); // null = ยังไม่ได้สุ่ม
  const colors = themes[theme];

  return (
    <div className={`flex h-full flex-col rounded-[2rem] p-5 shadow-sm sm:p-7 ${colors.card}`}>
      <h3 className={`font-hand text-xl font-bold ${colors.title}`}>{title}</h3>

      <div
        aria-live="polite"
        className="mt-4 grid min-h-72 flex-1 place-items-center rounded-3xl bg-white/90 p-5 text-center"
      >
        {friend ? (
          // key เปลี่ยน = วาดใหม่ เพื่อนตัวใหม่จึงค่อย ๆ ปรากฏทุกครั้งที่สุ่ม
          <div
            key={friend.id}
            className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in motion-safe:zoom-in-90"
          >
            {/* วงกลมสีอ่อนข้างหลัง ให้ตัวสีขาวอย่างกระต่ายเห็นชัด */}
            <div className={`mx-auto grid size-44 place-items-center rounded-full ${colors.card}`}>
              <img src={friend.image} alt="" className="size-28 object-contain" />
            </div>
            <p className={`mt-3 font-hand text-2xl font-bold ${colors.title}`}>{t(friend.name)}</p>
            <p className="mt-1 text-sm font-semibold text-balance text-cocoa-soft">
              <Phrases text={t("ความหมาย: {meaning}", { meaning: friend.meaning })} />
            </p>
            <p className="mt-3 leading-relaxed text-balance">
              <Phrases text={t(friend.message)} />
            </p>
          </div>
        ) : (
          <div>
            {/* ยังไม่สุ่ม: โชว์เพื่อน 3 ตัวแรกจาง ๆ ให้รู้ว่ามีอะไรรออยู่ */}
            <div className="flex justify-center opacity-50" aria-hidden="true">
              {friends.slice(0, 3).map(({ id, image }) => (
                <img key={id} src={image} alt="" className="-mx-1 size-18 object-contain" />
              ))}
            </div>
            <p className={`mt-4 font-hand text-xl leading-normal font-bold ${colors.title}`}>
              <Phrases text={question} />
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setFriend(pickOther(friends, friend))}
        className={`mx-auto mt-4 flex min-h-12 items-center gap-2 rounded-full px-6 font-hand text-[17px] font-bold text-white transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${colors.button}`}
      >
        <Shuffle className="size-4.5" aria-hidden="true" /> {friend ? t("สุ่มใหม่") : t("สุ่มเพื่อนวันนี้")}
      </button>
    </div>
  );
}

export default CompanionCard;
