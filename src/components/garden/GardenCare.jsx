import { Phone } from "lucide-react";
import { useLanguage } from "@/language/LanguageContext";

// เขียนเฉพาะสิ่งที่เว็บทำได้จริงตอนนี้ ข้อที่ยังไม่มีใส่ isComing ไว้ มี Backend แล้วค่อยเอาออก
const careSteps = [
  { title: "อ่านก่อนขึ้นสวน", text: "คำที่อาจทำร้ายใจจะยังไม่ถูกส่ง และชวนให้เขียนใหม่" },
  { title: "ไม่แน่ใจ ให้คนสวนดู", text: "ลิงก์ เบอร์โทร และเรื่องแรกของสมาชิกใหม่ รอตรวจก่อน", isComing: true },
  { title: "เพื่อนช่วยกันบอก", text: "เจออะไรไม่น่ารัก กดรายงาน แล้วเราจะซ่อนเรื่องนั้นให้" },
];

const rules = ["ใจดีต่อกัน ไม่ตัดสิน", "ไม่ลงรูปคนอื่นโดยเขาไม่รู้", "ไม่ขายของ ไม่ชวนลงทุน"];

function GardenCare() {
  const { t } = useLanguage();
  return (
    <>
      <section aria-labelledby="care-title" className="rounded-3xl bg-surface p-5 shadow-sm">
        <h2 id="care-title" className="font-hand text-lg font-bold">
          {t("เราดูแลสวนกันยังไง")}
        </h2>
        <ol className="mt-3 flex flex-col gap-3">
          {careSteps.map((step, index) => (
            <li key={step.title} className="flex gap-2.5 text-sm leading-relaxed">
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-sage-light font-semibold"
              >
                {index + 1}
              </span>
              <div>
                <p className="font-semibold">
                  {t(step.title)}
                  {step.isComing && (
                    <span className="ml-1.5 rounded-full bg-cocoa/10 px-2 py-0.5 text-xs whitespace-nowrap">
                      {t("เร็ว ๆ นี้")}
                    </span>
                  )}
                </p>
                <p className="text-cocoa-soft">{t(step.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="rules-title" className="rounded-3xl bg-cream p-5 shadow-sm">
        <h2 id="rules-title" className="font-hand text-lg font-bold">
          {t("กติกาของสวน")}
        </h2>
        <ul className="mt-2 text-[15px] leading-loose">
          {rules.map((rule) => (
            <li key={rule}>{t(rule)}</li>
          ))}
        </ul>
      </section>

      <a
        href="tel:1323"
        className="flex items-center gap-3 rounded-3xl border border-heart/50 bg-surface px-5 py-4 shadow-sm transition hover:shadow-md"
      >
        <Phone className="size-6 shrink-0" aria-hidden="true" />
        <span>
          <span className="block text-[13px] text-cocoa-soft">{t("วันไหนไม่ไหว มีคนรอฟัง 24 ชม.")}</span>
          <span className="text-2xl font-bold">1323</span>
        </span>
      </a>
    </>
  );
}

export default GardenCare;
