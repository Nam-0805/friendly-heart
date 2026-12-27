import { useEffect, useRef, useState } from "react";
import PetalTrail from "@/components/PetalTrail";
import FieldBreeze from "./FieldBreeze";
import FlowerInField from "./FlowerInField";
import FlowerSimulation from "./FlowerSimulation";
import NightSky from "./NightSky";
import { useLanguage } from "@/language/LanguageContext";

const simOptions = [0, 10, 100, 500, 1000]; // 0 = ทุ่งตอนนี้ ไม่มีดอกจำลอง

// ภาพทุ่งด้านบนของหน้าสวน: เรื่อง 1 เรื่อง = ดอกไม้ 1 ดอก
function GardenField({ stories, isMine, openId, onOpen, onRead, onFindMine, hasNoFlower, plantHref }) {
  const { t } = useLanguage();
  const fieldRef = useRef(null);
  const [field, setField] = useState({ width: 0, height: 0 });
  const [simTotal, setSimTotal] = useState(0); // ลองดูว่าทุ่งจะเป็นยังไงถ้ามีเรื่องเท่านี้

  // วัดขนาดของทุ่ง และวัดใหม่เมื่อย่อ-ขยายหน้าจอ ดอกจะได้ยืนถูกที่บนเนินเสมอ
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setField({ width, height });
    });
    observer.observe(fieldRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* isolate: ลำดับซ้อนของดอกไม้อยู่แค่ในกรอบนี้ ไม่ขึ้นมาบัง NavBar */}
      <section
        ref={fieldRef}
        id="field"
        className="relative isolate h-[680px] scroll-mt-16 overflow-hidden bg-meadow md:h-[clamp(720px,45vw,880px)]"
      >
        {/* มือถือโหลดภาพที่ตัดเหลือฝั่งขวา ไฟล์เล็กกว่าครึ่ง */}
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/garden/meadow-mobile.webp" />
          <img
            src="/images/garden/meadow.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-right-bottom md:object-bottom"
          />
        </picture>
        <NightSky />
        {field.width > 0 && (
          // เรื่องจริงมีดอกของตัวเองอยู่แล้ว จึงเติมดอกจำลองเฉพาะส่วนที่ขาด
          <FlowerSimulation count={Math.max(0, simTotal - stories.length)} {...field} />
        )}
        {/* ด้านบนขาวนวลให้ตัวหนังสืออ่านง่าย ด้านล่างจางเป็นสีเดียวกับพื้นหลังส่วนถัดไป */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-90 bg-linear-to-b from-surface/60 to-surface/0 dark:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-paper/0 via-paper/50 to-paper"
        />

        <FieldBreeze />
        <PetalTrail />

        <div className="absolute inset-x-4 top-10 z-10 flex flex-col items-center text-center md:top-14">
          <h1 className="font-hand text-[42px] leading-tight font-bold md:text-[64px]">{t("สวนเรื่องดี ๆ")}</h1>
          <p className="mt-2 leading-relaxed font-medium md:text-lg">
            {t("หนึ่งเรื่องดี ๆ คือดอกไม้หนึ่งดอก")}
            <br />
            {t("ทุ่งนี้โตขึ้นเพราะพวกเราทุกคน")}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <a
              href={plantHref}
              className="flex min-h-12 items-center rounded-full bg-sage px-7 font-hand text-[17px] font-semibold hover:bg-sage-dark"
            >
              {t("ปลูกเรื่องดี ๆ")}
            </a>
            <button
              type="button"
              onClick={onFindMine}
              className="min-h-12 rounded-full bg-surface/90 px-6 font-hand text-[17px] font-semibold hover:bg-surface"
            >
              {t("หาดอกของฉัน")}
            </button>
          </div>
          <div role="status">
            {hasNoFlower && (
              <p className="mt-3 rounded-2xl bg-surface px-4 py-2.5 text-[15px]">
                {t("ยังไม่มีดอกของคุณเลย มาปลูกดอกแรกกันนะ")}
              </p>
            )}
          </div>
        </div>

        {field.width > 0 &&
          stories.map((story) => (
            <FlowerInField
              key={story.id}
              story={story}
              isMine={isMine(story)}
              isOpen={openId === story.id}
              field={field}
              onToggle={() => onOpen(openId === story.id ? null : story.id)}
              onRead={() => onRead(story.id)}
            />
          ))}
      </section>

      <div className="bg-paper px-4 pt-1 text-center">
        <div role="group" aria-labelledby="sim-title" className="flex flex-wrap items-center justify-center gap-2">
          <p id="sim-title" className="w-full text-[15px] font-medium md:mr-2 md:w-auto">
            {t("ลองดูทุ่งตอนมีเรื่องดี ๆ มากขึ้น")}
          </p>
          {simOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSimTotal(option)}
              aria-pressed={simTotal === option}
              className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${
                simTotal === option ? "bg-sage-dark" : "bg-sage-light hover:bg-sage"
              }`}
            >
              {option === 0 ? t("ตอนนี้") : option.toLocaleString("th-TH")}
            </button>
          ))}
        </div>
        <p role="status" className="mt-2 min-h-5 text-[13px] text-cocoa-soft">
          {simTotal > 0 && t("ดอกเล็ก ๆ ที่ไม่มีชื่อเป็นดอกจำลอง ดอกที่มีชื่อเท่านั้นที่กดอ่านเรื่องได้")}
        </p>
      </div>
    </>
  );
}

export default GardenField;
