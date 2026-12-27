import { ChevronDown, Menu, Phone, Search } from "lucide-react";
import { Link, useLocation } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/auth/AuthContext";
import LanguageSwitch from "./LanguageSwitch";
import AccountMenuItems from "./member/AccountMenuItems";
import Avatar from "./member/Avatar";
import NotificationMenu from "./member/NotificationMenu";
import { useActiveSection } from "@/lib/useActiveSection";
import logo from "../assets/logo-icon.webp";
import { useLanguage } from "@/language/LanguageContext";

// ข้อมูลเมนู: ใส่ / นำหน้า # เพื่อให้กดจากหน้าอ่านบทความแล้วกลับมาที่หน้าแรกได้ถูกจุด
// section = id ของส่วนในหน้าแรก (เมนูที่ไม่มี section คือหน้าของตัวเอง)
const menus = [
  { label: "หน้าแรก", to: "/" },
  { label: "บทความ", to: "/#articles", section: "articles" },
  { label: "สวนเรื่องดี ๆ", to: "/garden" },
  { label: "พักใจ", to: "/#breathe", section: "breathe" },
  { label: "เกี่ยวกับเรา", to: "/about" },
];
const sectionIds = menus.filter((menu) => menu.section).map((menu) => menu.section);

function NavBar() {
  const { t } = useLanguage();
  const { pathname, state } = useLocation();
  const { user } = useAuth();
  // จำหน้าที่อยู่ตอนนี้ไว้ เข้าสู่ระบบเสร็จจะได้กลับมาที่เดิม (ถ้าอยู่หน้าสมัคร/เข้าสู่ระบบอยู่แล้ว ใช้ค่าเดิม)
  const authState = ["/signup", "/login"].includes(pathname) ? state : { from: pathname };

  // อยู่หน้าแรก: ไฮไลต์ตามส่วนที่เลื่อนถึง ถ้าไม่ได้อยู่ส่วนไหนเลยค่อยไฮไลต์ "หน้าแรก"
  const activeSection = useActiveSection(sectionIds, pathname === "/");
  const isActive = (menu) =>
    menu.section ? menu.section === activeSection : menu.to === pathname && !activeSection;

  return (
    <header className="sticky top-0 z-30 border-b border-cocoa/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        {/* ซ้าย: โลโก้ */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src={logo} alt="" className="h-10 w-auto" />
          {/* จอเล็กซ่อนชื่อ (แต่โปรแกรมอ่านหน้าจอยังอ่านได้) ไม่ให้แถบเมนูล้นจอ */}
          <span className="sr-only font-hand text-2xl font-bold text-rose sm:not-sr-only">
            Friendly Heart
          </span>
        </Link>

        {/* กลาง: เมนู (ซ่อนบนจอเล็ก) */}
        <nav className="hidden items-center gap-1 xl:flex">
          {menus.map((menu) => (
            <Link
              key={menu.label}
              to={menu.to}
              aria-current={isActive(menu) ? (menu.section ? "location" : "page") : undefined}
              className={`flex min-h-11 items-center rounded-full px-3 text-[15px] font-bold whitespace-nowrap transition duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${
                isActive(menu)
                  ? "bg-fern text-white"
                  : "text-cocoa-soft hover:bg-sage-light hover:text-leaf"
              }`}
            >
              {t(menu.label)}
            </Link>
          ))}
        </nav>

        {/* ขวา: ค้นหา (พาไปช่องค้นหาบทความ) + การแจ้งเตือน + บัญชี + ภาษา */}
        <div className="flex shrink-0 items-center gap-1 text-sm text-cocoa-soft">
          <Link
            to="/#search"
            aria-label={t("ค้นหาบทความ")}
            className="hidden size-11 place-items-center rounded-full text-leaf transition hover:bg-sage-light motion-safe:hover:-translate-y-0.5 xl:grid"
          >
            <Search className="size-5" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          {user ? (
            <>
              <NotificationMenu />
              {/* จอใหญ่: กดชื่อเพื่อเปิดเมนูบัญชี (จอเล็กรวมอยู่ในเมนู 3 ขีด) */}
              <DropdownMenu>
                <DropdownMenuTrigger className="hidden min-h-11 items-center gap-2 rounded-full px-2 font-semibold text-cocoa hover:bg-cocoa/5 xl:flex">
                  <Avatar src={user.avatar} className="size-8" />
                  <span className="max-w-28 truncate">{user.name}</span>
                  <ChevronDown className="size-4" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 rounded-2xl bg-white p-1.5 text-cocoa">
                  <AccountMenuItems />
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="hidden items-center gap-1 xl:flex">
              <Link
                to="/login"
                state={authState}
                className="flex min-h-11 items-center rounded-full px-4 text-[15px] font-bold whitespace-nowrap text-leaf transition hover:bg-sage-light motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
              >
                {t("เข้าสู่ระบบ")}
              </Link>
              <Link
                to="/signup"
                state={authState}
                className="flex min-h-11 items-center rounded-full bg-fern px-4 text-[15px] font-bold text-white transition hover:bg-[#548048] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
              >
                {t("สมัครสมาชิก")}
              </Link>
            </div>
          )}

          <div className="xl:ml-2">
            <LanguageSwitch />
          </div>

          {/* มือถือ/แท็บเล็ต: ปุ่มเปิดเมนู Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t("เปิดเมนู")}
              className="grid size-11 place-items-center rounded-full text-cocoa hover:bg-cocoa/5 xl:hidden"
            >
              <Menu className="size-6" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-2xl bg-white p-1.5 text-cocoa">
              {menus.map((menu) => (
                <DropdownMenuItem
                  key={menu.label}
                  asChild
                  className={`min-h-11 rounded-xl px-3 text-base font-semibold ${
                    isActive(menu)
                      ? "bg-fern text-white focus:bg-[#548048] focus:text-white"
                      : "focus:bg-sage-light"
                  }`}
                >
                  <Link to={menu.to}>{t(menu.label)}</Link>
                </DropdownMenuItem>
              ))}

              <DropdownMenuSeparator />
              {user ? (
                <>
                  <DropdownMenuLabel className="flex items-center gap-2 px-3 text-sm text-cocoa-soft">
                    <Avatar src={user.avatar} className="size-8" />
                    <span className="truncate">{user.name}</span>
                  </DropdownMenuLabel>
                  <AccountMenuItems />
                </>
              ) : (
                <>
                  <DropdownMenuItem
                    asChild
                    className="min-h-11 rounded-xl px-3 text-base focus:bg-sage-light"
                  >
                    <Link to="/login" state={authState}>{t("เข้าสู่ระบบ")}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    asChild
                    className="min-h-11 rounded-xl px-3 text-base focus:bg-sage-light"
                  >
                    <Link to="/signup" state={authState}>{t("สมัครสมาชิก")}</Link>
                  </DropdownMenuItem>
                </>
              )}

              <DropdownMenuSeparator />
              {/* สายด่วนอยู่ในเมนูเสมอ ไม่ต้องเลื่อนลงไปหาท้ายเว็บ */}
              <DropdownMenuItem
                asChild
                className="min-h-11 rounded-xl px-3 text-base focus:bg-blush"
              >
                <a href="tel:1323">
                  <Phone className="size-4" aria-hidden="true" />
                  {t("สายด่วนสุขภาพจิต 1323")}
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
