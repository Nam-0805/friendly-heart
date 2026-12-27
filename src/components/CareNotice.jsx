import { Phone } from "lucide-react";
import { useLanguage } from "@/language/LanguageContext";

// กล่องที่ขึ้นก่อนข้อความจะถูกส่ง ใช้ร่วมกันทั้งเรื่องในสวน คุยใต้เรื่อง และความคิดเห็นใต้บทความ
// type มาจาก checkText: "crisis" ชวนโทร 1323 / "harsh" ชวนเขียนใหม่ / null ไม่แสดงอะไร
// onContinue = ยืนยันส่งต่อ (มีเฉพาะ crisis เพราะบางคนกำลังเล่าว่าผ่านมันมาได้แล้ว)
function CareNotice({ type, onContinue, continueLabel }) {
  const { t } = useLanguage();
  if (type === "crisis") {
    return (
      <div role="alert" className="rounded-2xl border border-heart bg-petal p-4">
        <p className="font-semibold">{t("ดูเหมือนวันนี้ใจหนักมากเลยนะ")}</p>
        <p className="mt-1 text-sm leading-relaxed text-cocoa-soft">
          {t("คุณไม่ต้องแบกไว้คนเดียว สายด่วนสุขภาพจิต 1323 มีคนพร้อมฟังตลอด 24 ชั่วโมง")}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href="tel:1323"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage px-6 font-semibold hover:bg-sage-dark"
          >
            <Phone className="size-4" aria-hidden="true" /> {t("โทร 1323")}
          </a>
          <button
            type="button"
            onClick={onContinue}
            className="min-h-11 rounded-full border border-sage-dark bg-surface px-5 text-sm font-semibold hover:bg-sage-light"
          >
            {continueLabel}
          </button>
        </div>
      </div>
    );
  }

  if (type === "harsh") {
    return (
      <p role="alert" className="rounded-2xl bg-cream p-4 text-sm leading-relaxed">
        <span className="font-semibold">{t("มีบางคำที่อาจทำให้ใครเสียใจได้")}</span>
        <br />
        {t("ข้อความยังไม่ถูกส่ง ลองพูดใหม่แบบที่เราอยากได้ยินดูไหม")}
      </p>
    );
  }

  return null;
}

export default CareNotice;
