import { Navigate, Outlet, useLocation } from "react-router";
import NotFoundPage from "@/pages/NotFoundPage";
import { useAuth } from "./AuthContext";
import { useLanguage } from "@/language/LanguageContext";

// ครอบหน้าที่ต้องเข้าสู่ระบบก่อน (หน้าสมาชิกและแผงแอดมิน)
// ยังไม่เข้าสู่ระบบ: ไปหน้าเข้าสู่ระบบก่อน เสร็จแล้วจะพากลับมาหน้าเดิม
// adminOnly = เปิดได้เฉพาะแอดมิน
// (เป็นแค่การซ่อนหน้าจอ วันหลังมี Backend ต้องให้ Server ตรวจสิทธิ์อีกชั้นเสมอ)
function RequireLogin({ adminOnly = false }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (!user) {
    return <Navigate to={adminOnly ? "/admin/login" : "/login"} state={{ from: pathname }} replace />;
  }
  if (adminOnly && user.role !== "admin") {
    return <NotFoundPage title={t("หน้านี้สำหรับแอดมิน")} message={t("บัญชีของคุณเป็นสมาชิก เขียนบทความได้ที่เมนูบทความของฉัน")} />;
  }
  return <Outlet />;
}

export default RequireLogin;
