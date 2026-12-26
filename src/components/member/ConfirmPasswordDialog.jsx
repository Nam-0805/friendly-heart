import { useRef } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// กล่องถามยืนยันก่อนเปลี่ยนรหัสผ่าน ตัวแม่สั่งเปิด-ปิดผ่าน open และ onOpenChange
function ConfirmPasswordDialog({ open, onOpenChange, onConfirm }) {
  const openerRef = useRef(null); // จำจุดที่กดไว้ ปิดแล้วโฟกัสกลับที่เดิม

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
        <AlertDialogTitle className="font-hand text-2xl font-bold">เปลี่ยนรหัสผ่านเลยไหม?</AlertDialogTitle>
        <AlertDialogDescription className="text-base">
          ครั้งหน้าต้องใช้รหัสผ่านใหม่ในการเข้าสู่ระบบนะ
        </AlertDialogDescription>
        {/* ! ต่อท้าย class = ให้ชนะ class เดิมของปุ่ม shadcn */}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <AlertDialogCancel className="h-12! rounded-full! border-sage-dark! bg-white px-7! text-base! font-semibold! hover:bg-sage-light">
            ยกเลิก
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="h-12! rounded-full! bg-sage! px-7! text-base! font-semibold! text-cocoa! hover:bg-sage-dark!"
          >
            เปลี่ยนรหัสผ่าน
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ConfirmPasswordDialog;
