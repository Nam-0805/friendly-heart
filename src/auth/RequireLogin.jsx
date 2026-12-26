import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext";

// ครอบหน้าที่ต้องเข้าสู่ระบบก่อน (หน้าสมาชิกและแผงแอดมิน)
// ยังไม่เข้าสู่ระบบ: ไปหน้าเข้าสู่ระบบก่อน เสร็จแล้วจะพากลับมาหน้าเดิม
// loginPath = หน้าเข้าสู่ระบบที่จะพาไป
function RequireLogin({ loginPath = "/login" }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (!user) return <Navigate to={loginPath} state={{ from: pathname }} replace />;
  return <Outlet />;
}

export default RequireLogin;
