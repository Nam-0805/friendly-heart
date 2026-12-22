import { useRef } from "react";
import { X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import SoonBadge from "@/components/SoonBadge";

// กล่องแจ้งให้เข้าสู่ระบบก่อน ตัวแม่เป็นคนสั่งเปิด-ปิดผ่าน open และ onOpenChange
function LoginDialog({ open, onOpenChange }) {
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
        className="max-w-[calc(100%-3rem)] justify-items-center gap-4 rounded-3xl bg-white px-6 py-10 text-center"
      >
        <AlertDialogCancel
          variant="ghost"
          aria-label="ปิด"
          className="absolute top-3 right-3 size-11 rounded-full p-0 hover:bg-cocoa/5"
        >
          <X className="size-5" />
        </AlertDialogCancel>

        <AlertDialogTitle className="px-6 font-hand text-2xl font-bold">
          สร้างบัญชีก่อนนะ
        </AlertDialogTitle>
        <AlertDialogDescription className="text-base">
          ต้องเข้าสู่ระบบก่อนถึงจะกดหัวใจหรือแสดงความคิดเห็นได้ ตอนนี้ระบบสมาชิกยังไม่เปิดใช้
        </AlertDialogDescription>

        {/* ยังไม่มีหน้าสมัครและเข้าสู่ระบบ จึงกดไม่ได้ */}
        <button
          type="button"
          disabled
          className="flex min-h-12 items-center gap-2 rounded-full bg-sage/50 px-7 font-semibold"
        >
          สร้างบัญชี <SoonBadge />
        </button>
        <p className="text-sm text-cocoa-soft">
          มีบัญชีอยู่แล้ว?{" "}
          <button type="button" disabled className="font-semibold">
            เข้าสู่ระบบ
          </button>
        </p>

        <AlertDialogCancel
          variant="ghost"
          className="h-11 rounded-full px-5 text-base text-leaf underline underline-offset-4 hover:bg-cocoa/5"
        >
          กลับไปอ่านต่อ
        </AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default LoginDialog;
