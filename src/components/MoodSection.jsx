import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import MoodFace from "./MoodFace";
import { moods } from "../data/moods";
import { useLanguage } from "@/language/LanguageContext";

function MoodSection() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(null);
  const selectedMood = moods.find((mood) => mood.id === selectedId);
  // ไปหน้าอื่นใช้ Link (ไม่โหลดเว็บใหม่ ข้อมูลที่เข้าสู่ระบบไว้จึงไม่หาย) นอกนั้นใช้ <a> ธรรมดา
  const MoodLink = selectedMood?.link.to ? Link : "a";

  return (
    <section id="mood" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 pt-16 pb-14 md:pt-20 md:pb-20 text-center">
      <h2 className="font-hand text-3xl font-bold md:text-5xl">{t("วันนี้รู้สึกยังไงบ้าง")}</h2>
      <p className="mt-3 text-sm text-cocoa-soft md:text-base">
        {t("เลือกได้เลยไม่ต้องคิดนาน แล้วเราจะชวนทำสิ่งที่ช่วยได้ · ไม่มีการบันทึกคำตอบของคุณ")}
      </p>

      {/* การ์ดอารมณ์ */}
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-3 md:grid-cols-6 md:gap-4">
        {moods.map((mood) => {
          const isSelected = mood.id === selectedId;
          return (
            <button
              key={mood.id}
              type="button"
              onClick={() => setSelectedId(isSelected ? null : mood.id)}
              aria-pressed={isSelected}
              className={`flex flex-col items-center gap-3 rounded-3xl border bg-surface px-2 py-6 transition duration-300 hover:shadow-[0_10px_30px_rgb(84_102_64/0.18)] motion-safe:hover:-translate-y-1 ${
                isSelected ? "border-sage-dark shadow-md" : "border-transparent shadow-sm"
              }`}
            >
              <MoodFace face={mood.id} colorClass={mood.faceColor} />
              <span className="font-semibold">{t(mood.label)}</span>
            </button>
          );
        })}
      </div>

      {/* ข้อความชวนทำ: แสดงเมื่อเลือกอารมณ์แล้ว */}
      <div aria-live="polite" className="mx-auto mt-6 max-w-2xl">
        {selectedMood && (
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-surface p-6 shadow-sm sm:flex-row sm:text-left">
            <p className="flex-1 leading-relaxed">{t(selectedMood.message)}</p>
            <MoodLink
              to={selectedMood.link.to}
              href={selectedMood.link.href}
              className="flex shrink-0 items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold hover:bg-sage-dark"
            >
              {t(selectedMood.link.label)} <ArrowRight className="size-4" />
            </MoodLink>
          </div>
        )}
      </div>
    </section>
  );
}

export default MoodSection;
