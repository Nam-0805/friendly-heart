import { Outlet } from "react-router";
import NavBar from "./NavBar";
import Footer from "./Footer";

// โครงของหน้าเว็บปกติ (ไม่รวมแผงแอดมิน): <Outlet /> คือช่องที่ Router เอาหน้าปัจจุบันมาใส่
function Layout() {
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
