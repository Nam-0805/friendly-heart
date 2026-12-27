import { BookOpen, Play, RotateCcw, Sprout, Square } from "lucide-react";
import { Link } from "react-router";
import { ROUNDS } from "@/lib/useBreathing";
import { useLanguage } from "@/language/LanguageContext";

// ข้อความและหน้าตาวงกลมของแต่ละจังหวะ
const phases = {
  inhale: { label: "หายใจเข้า…", color: "bg-breath-in", isBig: true },
  hold: { label: "กลั้นไว้เบา ๆ", color: "bg-breath-hold", isBig: true },
  exhale: { label: "หายใจออกช้า ๆ", color: "bg-breath-out", isBig: false },
  rest: { label: "พัก… ไม่ต้องทำอะไร", color: "bg-breath-rest", isBig: false },
};
const stillCircle = { color: "bg-breath-in", isBig: false }; // ตอนยังไม่เริ่ม หยุด หรือครบแล้ว

const pill =
  "inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-hand text-[17px] font-bold transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95";
const greenPill = `${pill} bg-fern text-white hover:bg-fern-dark`;
const whitePill = `${pill} bg-surface`;
const peachPill = `${pill} bg-coral-light text-coral-dark hover:bg-coral`;

function BreathingCard({ breathing }) {
  const { t } = useLanguage();
  const { isActive, isDone, isPreparing, phase, countdown, round, start, restart, stop } = breathing;
  const circle = phases[phase] ?? stillCircle;

  let hint = t("หายใจแบบกล่อง 4-4-4-4 · {ROUNDS} รอบ", { ROUNDS });
  if (isActive) hint = t("รอบที่ {round} จาก {ROUNDS}", { round, ROUNDS });
  if (isDone) hint = t("ครบ {ROUNDS} รอบแล้ว", { ROUNDS });

  // ข้อความในวงกลมตอนที่ไม่ได้นับ
  let message = [t("พร้อมเมื่อไหร่"), t("กดเริ่มได้เลย")];
  if (isPreparing) message = [t("เริ่มใหม่"), t("อีกครั้งนะ")];
  if (isDone) message = [t("เก่งมากเลย"), t("หายใจครบแล้ว")];

  function getDotColor(dot) {
    if (isDone || (isActive && dot < round)) return "bg-fern"; // รอบที่ผ่านแล้ว
    if (isActive && dot === round) return "bg-[#EFA083]"; // รอบนี้
    return "bg-cocoa/20";
  }

  // ปุ่มแรกเป็นปุ่มเดิมที่เปลี่ยนหน้าที่ คนใช้คีย์บอร์ดกดแล้วจึงไม่หลุดตำแหน่ง
  let mainButton = { label: t("เริ่มหายใจ"), icon: Play, onClick: start, className: `${greenPill} min-h-14 px-9 text-lg` };
  if (isActive) {
    mainButton = { label: t("หยุด"), icon: Square, onClick: stop, className: `${whitePill} text-berry hover:bg-blush` };
  } else if (isDone) {
    mainButton = { label: t("หายใจอีกรอบ"), icon: RotateCcw, onClick: start, className: peachPill };
  }
  const MainIcon = mainButton.icon;

  return (
    <div className="flex flex-col items-center rounded-[2rem] bg-surface/85 px-4 py-9 text-center shadow-sm">
      {/* วงประ = ขอบเขตที่วงกลมจะขยายไปถึง */}
      <div className="grid size-60 place-items-center rounded-full border-2 border-dashed border-sage-dark/80 sm:size-72">
        {/* ขยาย-หด 4 วินาทีเท่ากับ 1 จังหวะ ส่วนตอนหยุดหรือเริ่มใหม่หดกลับใน 1 วินาที
            ตั้งเครื่องให้ลดการเคลื่อนไหว: วงกลมไม่ขยาย ดูจังหวะจากข้อความและตัวเลขแทน */}
        <div
          className={`grid size-2/3 place-items-center rounded-full shadow-[inset_0_-8px_24px_rgb(95_143_82/0.22),0_12px_28px_rgb(84_102_64/0.18)] ${
            circle.color
          } ${circle.isBig ? "motion-safe:scale-[1.28]" : "scale-100"} ${
            phase
              ? "[transition:scale_4s_ease-in-out,background-color_2.5s_ease-in-out]"
              : "[transition:scale_1s_ease-in-out,background-color_1s_ease-in-out]"
          }`}
        >
          {/* sr-only: อ่านออกเสียงอย่างเดียว เปลี่ยนทุก 4 วินาที / aria-hidden: เห็นอย่างเดียว ไม่ให้ถูกอ่านทุกวินาที */}
          <p aria-live="polite" className="sr-only">
            {phase ? t("{label} รอบที่ {round}", { label: phases[phase].label, round }) : message.join(" ")}
          </p>
          <div aria-hidden="true" className="px-1 text-leaf">
            {phase ? (
              <>
                <p className="font-hand text-5xl leading-none font-bold">{countdown}</p>
                <p className="mt-2 text-sm font-semibold text-cocoa sm:text-[15px]">{t(phases[phase].label)}</p>
              </>
            ) : (
              <p className="font-hand text-lg leading-snug font-bold sm:text-xl">
                {message[0]}
                <br />
                {message[1]}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* จุดบอกรอบ */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span aria-hidden="true" className="flex gap-2">
          {Array.from({ length: ROUNDS }, (_, index) => (
            <span
              key={index}
              className={`size-3 rounded-full transition-colors duration-700 ${getDotColor(index + 1)}`}
            />
          ))}
        </span>
        <p className="text-sm font-semibold text-cocoa-soft">{hint}</p>
      </div>

      {isDone && (
        <p className="mt-4 leading-relaxed text-cocoa-soft">
          {t("ใจเต้นช้าลงบ้างไหม ขอบคุณที่ให้เวลาตัวเองนะ")}
          <br />
          {t("จะไปเดินเล่นในสวนต่อ หรืออ่านบทความเบา ๆ ก็ได้")}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        {isDone && (
          <>
            <Link to="/garden" className={greenPill}>
              <Sprout className="size-4.5" aria-hidden="true" /> {t("ไปสวนเรื่องดี ๆ")}
            </Link>
            <Link to="/articles" className={`${whitePill} text-leaf hover:bg-sage-light`}>
              <BookOpen className="size-4.5" aria-hidden="true" /> {t("อ่านบทความ")}
            </Link>
          </>
        )}
        <button type="button" onClick={mainButton.onClick} className={mainButton.className}>
          <MainIcon className="size-4.5" aria-hidden="true" /> {mainButton.label}
        </button>
        {isActive && (
          <button type="button" onClick={restart} className={peachPill}>
            <RotateCcw className="size-4.5" aria-hidden="true" /> {t("เริ่มใหม่")}
          </button>
        )}
      </div>
    </div>
  );
}

export default BreathingCard;
