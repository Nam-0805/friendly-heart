import { useState } from "react";
import { Coffee, QrCode, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useLanguage } from "@/language/LanguageContext";

const amounts = [39, 99, 199]; // บาท
const CUSTOM = "custom";

const choiceStyle = (isActive) =>
  `min-h-12 rounded-full border-2 px-4 font-hand text-[17px] font-bold transition motion-safe:active:scale-95 ${
    isActive ? "border-leaf bg-sage" : "border-sage bg-surface hover:bg-sage-light"
  }`;

// ปุ่ม "เลี้ยงกาแฟนามิ" ท้ายเว็บ + กล่องเลือกจำนวนเงิน
// ตอนนี้ยังไม่ผูกพร้อมเพย์ จึงบอกว่าเร็ว ๆ นี้ เมื่อพร้อมให้เปลี่ยนกล่อง QrCode ข้างล่างเป็น QR จริง
function SupportDialog() {
  const { t } = useLanguage();
  const [choice, setChoice] = useState(amounts[0]);
  const [customAmount, setCustomAmount] = useState("");
  const amount = choice === CUSTOM ? Number(customAmount) : choice;

  return (
    <AlertDialog>
      <AlertDialogTrigger className="inline-flex min-h-12 items-center gap-2 rounded-full bg-butter px-5 font-hand text-[17px] font-bold transition hover:bg-butter/80 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95">
        <Coffee className="size-5" aria-hidden="true" /> {t("เลี้ยงกาแฟนามิ")}
      </AlertDialogTrigger>

      <AlertDialogContent className="max-h-[calc(100svh-2rem)] max-w-[calc(100%-2rem)] justify-items-center gap-4 overflow-y-auto rounded-3xl bg-surface px-5 py-8 text-center sm:max-w-md sm:px-8">
        <AlertDialogCancel
          variant="ghost"
          aria-label={t("ปิด")}
          className="absolute top-3 right-3 size-11 rounded-full p-0 hover:bg-cocoa/5"
        >
          <X className="size-5" />
        </AlertDialogCancel>

        <AlertDialogTitle className="px-8 font-hand text-2xl font-bold">{t("เลี้ยงกาแฟนามิ")}</AlertDialogTitle>
        <AlertDialogDescription className="text-base leading-relaxed text-cocoa-soft">
          {t("ช่วยค่าดูแลเว็บเล็ก ๆ นี้ได้ตามสะดวก ไม่เลี้ยงก็ใช้ได้ทุกอย่างเหมือนเดิมนะ")}
        </AlertDialogDescription>

        <div role="group" aria-label={t("เลือกจำนวนเงิน")} className="grid w-full grid-cols-2 gap-2.5">
          {amounts.map((baht) => (
            <button
              key={baht}
              type="button"
              onClick={() => setChoice(baht)}
              aria-pressed={choice === baht}
              className={choiceStyle(choice === baht)}
            >
              {t("{baht} บาท", { baht: String(baht) })}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setChoice(CUSTOM)}
            aria-pressed={choice === CUSTOM}
            className={choiceStyle(choice === CUSTOM)}
          >
            {t("ระบุเอง")}
          </button>
        </div>

        {choice === CUSTOM && (
          <label className="w-full text-left text-sm font-semibold">
            {t("จำนวนเงิน (บาท)")}
            <input
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
              className="mt-1.5 block h-12 w-full rounded-2xl border border-cocoa/15 bg-surface px-4 text-base font-normal"
            />
          </label>
        )}

        {/* ที่ของ QR พร้อมเพย์ */}
        <div className="flex w-full flex-col items-center rounded-3xl border-2 border-dashed border-sage-dark bg-sage-light/50 px-4 py-7">
          <QrCode className="size-16 text-leaf opacity-60" strokeWidth={1.4} aria-hidden="true" />
          <p className="mt-3 font-hand text-xl font-bold">{t("เร็ว ๆ นี้")}</p>
          <p role="status" className="mt-1 text-sm text-cocoa-soft">
            {amount > 0
              ? t("QR พร้อมเพย์ {baht} บาท กำลังเตรียมอยู่ ตอนนี้ยังโอนไม่ได้นะ", { baht: String(amount) })
              : t("QR พร้อมเพย์กำลังเตรียมอยู่ ตอนนี้ยังโอนไม่ได้นะ")}
          </p>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default SupportDialog;
