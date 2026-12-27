import { useRef } from "react";
import { X } from "lucide-react";
import { Link, useLocation } from "react-router";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLanguage } from "@/language/LanguageContext";

// กล่องแจ้งให้เข้าสู่ระบบก่อน ตัวแม่เป็นคนสั่งเปิด-ปิดผ่าน open และ onOpenChange
function LoginDialog({ open, onOpenChange }) {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const authState = { from: pathname }; // เข้าสู่ระบบเสร็จแล้วพากลับมาบทความนี้
  const openerRef = useRef(null); // จำไว้ว่ากดจากปุ่มไหน ปิดแล้วจะได้โฟกัสกลับที่เดิม

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        onOpenAutoFocus={() => {
          openerRef.current = document.activeElement;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          openerRef.current?.focus();
        }}
        className="max-w-[calc(100%-3rem)] justify-items-center gap-4 rounded-3xl bg-surface px-6 py-10 text-center"
      >
        <AlertDialogCancel
          variant="ghost"
          aria-label={t("ปิด")}
          className="absolute top-3 right-3 size-11 rounded-full p-0 hover:bg-cocoa/5"
        >
          <X className="size-5" />
        </AlertDialogCancel>

        <AlertDialogTitle className="px-6 font-hand text-2xl font-bold">
          {t("สร้างบัญชีก่อนนะ")}
        </AlertDialogTitle>
        <AlertDialogDescription className="text-base">
          {t("ต้องเข้าสู่ระบบก่อนถึงจะกดหัวใจหรือแสดงความคิดเห็นได้")}
        </AlertDialogDescription>

        <Link
          to="/signup"
          state={authState}
          className="flex min-h-12 items-center rounded-full bg-sage px-7 font-semibold hover:bg-sage-dark"
        >
          {t("สร้างบัญชี")}
        </Link>
        <p className="text-sm text-cocoa-soft">
          {t("มีบัญชีอยู่แล้ว?")}{" "}
          <Link
            to="/login"
            state={authState}
            className="inline-block py-2 font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
          >
            {t("เข้าสู่ระบบ")}
          </Link>
        </p>

        <AlertDialogCancel
          variant="ghost"
          className="h-11 rounded-full px-5 text-base text-leaf underline underline-offset-4 hover:bg-cocoa/5"
        >
          {t("กลับไปอ่านต่อ")}
        </AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default LoginDialog;
