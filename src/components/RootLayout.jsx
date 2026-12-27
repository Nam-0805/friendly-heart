import { Outlet, ScrollRestoration } from "react-router";
import { Toaster } from "sonner";
import { useLanguage } from "@/language/LanguageContext";

// ชั้นนอกสุดของทุกหน้า ทั้งหน้าเว็บปกติและแผงแอดมิน
function RootLayout() {
  const { t } = useLanguage();
  return (
    <>
      <Outlet />
      {/* เปลี่ยนหน้าแล้วเริ่มบนสุด / กดย้อนกลับแล้วอยู่ที่เดิม / ลิงก์ที่มี # เลื่อนไปที่ section นั้น */}
      <ScrollRestoration />
      {/* ที่แสดงข้อความแจ้งเตือน: หน้าไหนเรียก toast.success(...) ก็มาขึ้นตรงนี้ */}
      <Toaster
        position="bottom-right"
        closeButton
        containerAriaLabel={t("การแจ้งเตือน")}
        toastOptions={{
          unstyled: true, // ใช้หน้าตาของเว็บเราแทนแบบสำเร็จรูป
          closeButtonAriaLabel: t("ปิดการแจ้งเตือน"),
          classNames: {
            toast: "relative flex w-full items-start gap-3 rounded-2xl p-4 pr-14 font-body text-cocoa shadow-lg",
            success: "bg-sage",
            error: "bg-blush",
            title: "font-semibold",
            description: "mt-0.5 text-sm",
            icon: "mt-0.5",
            closeButton: "absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full hover:bg-surface/50",
          },
        }}
      />
    </>
  );
}

export default RootLayout;
