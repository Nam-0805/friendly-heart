import { Outlet, ScrollRestoration } from "react-router";
import { Toaster } from "sonner";
import NavBar from "./NavBar";
import Footer from "./Footer";

// โครงที่ทุกหน้าใช้ร่วมกัน: <Outlet /> คือช่องที่ Router เอาหน้าปัจจุบันมาใส่
function Layout() {
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
      {/* เปลี่ยนหน้าแล้วเริ่มบนสุด / กดย้อนกลับแล้วอยู่ที่เดิม / ลิงก์ที่มี # เลื่อนไปที่ section นั้น */}
      <ScrollRestoration />
      {/* ที่แสดงข้อความแจ้งเตือน: หน้าไหนเรียก toast.success(...) ก็มาขึ้นตรงนี้ */}
      <Toaster
        position="bottom-right"
        closeButton
        containerAriaLabel="การแจ้งเตือน"
        toastOptions={{
          unstyled: true, // ใช้หน้าตาของเว็บเราแทนแบบสำเร็จรูป
          closeButtonAriaLabel: "ปิดการแจ้งเตือน",
          classNames: {
            toast: "relative flex w-full items-start gap-3 rounded-2xl p-4 pr-14 font-body text-cocoa shadow-lg",
            success: "bg-sage",
            error: "bg-blush",
            title: "font-semibold",
            description: "mt-0.5 text-sm",
            icon: "mt-0.5",
            closeButton: "absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full hover:bg-white/50",
          },
        }}
      />
    </>
  );
}

export default Layout;
