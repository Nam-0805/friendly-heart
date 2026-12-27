import { ExternalLink, LogOut, Menu } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router";
import { useLogOut } from "@/auth/useLogOut";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { adminMenus } from "@/data/adminMenus";
import logo from "@/assets/logo-icon.webp";
import LanguageSwitch from "@/components/LanguageSwitch";
import ThemeSwitch from "@/components/ThemeSwitch";
import { useLanguage } from "@/language/LanguageContext";

const sideItem = "flex min-h-11 w-full items-center gap-3 rounded-full px-4 text-sm";
const quietItem = "text-cocoa-soft hover:bg-cocoa/5 hover:text-cocoa";
const dropdownItem = "min-h-11 gap-3 rounded-xl px-3 text-base focus:bg-sage-light";

function Brand() {
  const { t } = useLanguage();
  return (
    <Link to="/admin/articles" className="flex items-center gap-2">
      <img src={logo} alt="" className="h-10 w-auto" />
      <span>
        <span className="block font-hand text-lg leading-tight whitespace-nowrap font-bold text-rose">Friendly Heart</span>
        <span className="block text-sm text-cocoa-soft">{t("แผงแอดมิน")}</span>
      </span>
    </Link>
  );
}

// โครงของแผงแอดมิน: จอใหญ่มี Sidebar ซ้าย / จอเล็กเป็นแถบบนกับเมนู Dropdown
function AdminLayout() {
  const { t } = useLanguage();
  const logOut = useLogOut();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      {/* จอเล็ก */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-cocoa/10 bg-bar/90 px-6 backdrop-blur lg:hidden">
        <Brand />
        <div className="flex items-center gap-1">
          <ThemeSwitch />
          <LanguageSwitch />
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t("เปิดเมนูแอดมิน")}
              className="grid size-11 place-items-center rounded-full hover:bg-cocoa/5"
            >
              <Menu className="size-6" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-2xl bg-surface p-1.5 text-cocoa">
              {adminMenus.map(({ label, to, icon: Icon }) => (
                <DropdownMenuItem key={to} asChild className={dropdownItem}>
                  <NavLink to={to} className="aria-[current=page]:font-bold">
                    <Icon aria-hidden="true" /> {t(label)}
                  </NavLink>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild className={dropdownItem}>
                <Link to="/">
                  <ExternalLink aria-hidden="true" /> {t("กลับไปหน้าเว็บ")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={logOut} className={dropdownItem}>
                <LogOut aria-hidden="true" /> {t("ออกจากระบบ")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* จอใหญ่ */}
      <aside className="sticky top-0 hidden h-screen flex-col overflow-y-auto border-r border-cocoa/10 bg-peach px-4 py-6 lg:flex">
        <div className="px-2">
          <Brand />
        </div>
        <nav aria-label={t("เมนูแอดมิน")} className="mt-8 flex flex-col gap-1">
          {adminMenus.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `${sideItem} ${isActive ? "bg-sage font-semibold" : quietItem}`}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" /> {t(label)}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1 border-t border-cocoa/10 pt-4">
          <div className="flex items-center gap-2 px-2">
            <ThemeSwitch />
            <LanguageSwitch />
          </div>
          <Link to="/" className={`${sideItem} ${quietItem}`}>
            <ExternalLink className="size-4" aria-hidden="true" /> {t("กลับไปหน้าเว็บ")}
          </Link>
          <button type="button" onClick={logOut} className={`${sideItem} ${quietItem}`}>
            <LogOut className="size-4" aria-hidden="true" /> {t("ออกจากระบบ")}
          </button>
        </div>
      </aside>

      {/* แต่ละหน้าใส่แถบหัวข้อ (AdminHeader) ของตัวเอง */}
      <main className="flex min-h-[calc(100vh-4rem)] flex-col bg-paper lg:min-h-screen">
        <Outlet />
        <p className="mt-auto px-6 py-6 text-sm text-cocoa-soft lg:px-12">
          {t("ตอนนี้เป็นระบบทดลอง สิ่งที่แก้ไว้จะหายเมื่อรีเฟรชหน้าเว็บ")}
        </p>
      </main>
    </div>
  );
}

export default AdminLayout;
