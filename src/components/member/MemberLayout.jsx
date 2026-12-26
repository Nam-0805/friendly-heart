import { Navigate, NavLink, Outlet, useLocation } from "react-router";
import { useAuth } from "@/auth/AuthContext";
import { memberMenus } from "@/data/memberMenus";
import Avatar from "./Avatar";

// โครงของหน้าสมาชิก: Sidebar อยู่ซ้าย ส่วน <Outlet /> คือหน้าที่เลือก (โปรไฟล์ / เปลี่ยนรหัสผ่าน)
function MemberLayout() {
  const { user } = useAuth();
  const { pathname } = useLocation();

  // ยังไม่เข้าสู่ระบบ: ไปหน้าเข้าสู่ระบบก่อน เสร็จแล้วจะพากลับมาหน้านี้
  if (!user) return <Navigate to="/login" state={{ from: pathname }} replace />;

  return (
    <main className="min-h-[70vh] bg-stories px-6 py-10 md:py-16">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[14rem_1fr] md:gap-10">
        <aside className="min-w-0">
          <div className="flex items-center gap-3 px-1">
            <Avatar src={user.avatar} className="size-12" />
            <div className="min-w-0">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="truncate text-sm text-cocoa-soft">@{user.username}</p>
            </div>
          </div>

          {/* มือถือ: เมนูเรียงแนวนอน / จอใหญ่: เรียงลงมาเป็น Sidebar */}
          <nav aria-label="เมนูสมาชิก" className="mt-5 flex gap-2 md:flex-col">
            {memberMenus.map(({ label, to, icon: Icon }) => (
              // NavLink รู้เองว่าอยู่หน้านี้ไหม (isActive) และใส่ aria-current ให้
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm md:flex-none md:justify-start ${
                    isActive ? "bg-sage font-semibold" : "text-cocoa-soft hover:bg-cocoa/5 hover:text-cocoa"
                  }`
                }
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" /> {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <section className="min-w-0 rounded-3xl bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
          <Outlet />
        </section>
      </div>
    </main>
  );
}

export default MemberLayout;
