import { useRef } from "react";
import { X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLanguage } from "@/language/LanguageContext";

// กล่องถามยืนยัน ใช้ร่วมกันทั้งเปลี่ยนรหัสผ่าน ลบบทความ และลบหมวดหมู่
// ตัวแม่สั่งเปิด-ปิดผ่าน open และ onOpenChange / isDanger = ปุ่มสีแดงสำหรับการลบ
function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel, onConfirm, isDanger }) {
  const { t } = useLanguage();
  const openerRef = useRef(null); // จำจุดที่กดไว้ ปิดแล้วโฟกัสกลับที่เดิม

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        onOpenAutoFocus={() => {
          openerRef.current = document.activeElement;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          // ถ้าลบไปแล้ว ปุ่มที่กดหายไปด้วย จึงโฟกัสที่หัวข้อของหน้าแทน
          if (openerRef.current?.isConnected) openerRef.current.focus();
          else document.querySelector("h1")?.focus();
        }}
        className="max-w-[calc(100%-3rem)] justify-items-center gap-4 rounded-3xl bg-surface px-6 py-10 text-center"
      >
        <AlertDialogCancel
          variant="ghost"
          aria-label={t("ปิด")}
          className="absolute top-3 right-3 size-11 rounded-full! p-0 hover:bg-cocoa/5"
        >
          <X className="size-5" />
        </AlertDialogCancel>
        <AlertDialogTitle className="px-6 font-hand text-2xl font-bold">{title}</AlertDialogTitle>
        <AlertDialogDescription className="text-base break-words">{description}</AlertDialogDescription>
        {/* ! ต่อท้าย class = ให้ชนะ class เดิมของปุ่ม shadcn */}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <AlertDialogCancel className="h-12! rounded-full! border-sage-dark! bg-surface px-7! text-base! font-semibold! hover:bg-sage-light">
            {t("ยกเลิก")}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={`h-12! rounded-full! px-7! text-base! font-semibold! ${
              isDanger
                ? "bg-danger! text-white! hover:bg-danger/90!"
                : "bg-sage! text-cocoa! hover:bg-sage-dark!"
            }`}
          >
            {confirmLabel}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ConfirmDialog;
