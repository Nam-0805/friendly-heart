import { Outlet, ScrollRestoration } from "react-router";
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
    </>
  );
}

export default Layout;
