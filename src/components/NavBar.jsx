import { Menu, Phone, Search } from "lucide-react";
import { Link, useLocation } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import SoonBadge from "./SoonBadge";
import logo from "../assets/logo-icon.png";

// ข้อมูลเมนู: ใส่ / นำหน้า # เพื่อให้กดจากหน้าอ่านบทความแล้วกลับมาที่หน้าแรกได้ถูกจุด
const menus = [
  { label: "หน้าแรก", to: "/" },
  { label: "บทความ", to: "/#articles" },
  { label: "สวนเรื่องดี ๆ", to: "/#stories" },
  { label: "พักใจ", to: "/#breathe" },
  { label: "เกี่ยวกับเรา", to: "/#about" },
];

function NavBar() {
  const { pathname } = useLocation();
  // ไฮไลต์ "หน้าแรก" เฉพาะตอนอยู่หน้าแรก
  const isActive = (menu) => menu.to === pathname;

  return (
    <header className="sticky top-0 z-30 border-b border-cocoa/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        {/* ซ้าย: โลโก้ */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src={logo} alt="" className="h-10 w-auto" />
          {/* จอเล็กซ่อนชื่อ (แต่โปรแกรมอ่านหน้าจอยังอ่านได้) ไม่ให้แถบเมนูล้นจอ */}
          <span className="sr-only font-hand text-2xl font-bold text-rose sm:not-sr-only">
            Friendly Heart
          </span>
        </Link>

        {/* กลาง: เมนู (ซ่อนบนจอเล็ก) */}
        <nav className="hidden h-full items-center gap-1 lg:flex">
          {menus.map((menu) => (
            <Link
              key={menu.label}
              to={menu.to}
              aria-current={isActive(menu) ? "page" : undefined}
              className={`flex h-full items-center border-b-2 px-3 text-sm transition ${
                isActive(menu)
                  ? "border-sage-dark font-bold text-cocoa"
                  : "border-transparent text-cocoa-soft hover:text-cocoa"
              }`}
            >
              {menu.label}
            </Link>
          ))}
        </nav>

        {/* ขวา (จอใหญ่): ค้นหา (พาไปช่องค้นหาบทความ) + บัญชี ยังไม่เปิดใช้ จึงกดไม่ได้และแสดงแบบเบา ๆ */}
        <div className="hidden shrink-0 items-center gap-1 text-sm text-cocoa-soft lg:flex">
          <Link
            to="/#search"
            aria-label="ค้นหาบทความ"
            className="grid size-11 place-items-center rounded-full hover:bg-cocoa/5 hover:text-cocoa"
          >
            <Search className="size-5" aria-hidden="true" />
          </Link>
          <button type="button" disabled className="px-2 py-2">
            เข้าสู่ระบบ
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" disabled className="px-2 py-2">
            สมัครสมาชิก
          </button>
          <SoonBadge />
        </div>

        {/* ขวา (มือถือ/แท็บเล็ต): ปุ่มเปิดเมนู Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="เปิดเมนู"
            className="grid size-11 place-items-center rounded-full hover:bg-cocoa/5 lg:hidden"
          >
            <Menu className="size-6" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 rounded-2xl bg-white p-1.5 text-cocoa">
            {menus.map((menu) => (
              <DropdownMenuItem
                key={menu.label}
                asChild
                className={`min-h-11 rounded-xl px-3 text-base focus:bg-sage-light ${
                  isActive(menu) ? "font-bold" : ""
                }`}
              >
                <Link to={menu.to}>{menu.label}</Link>
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />
            <DropdownMenuItem disabled className="min-h-11 justify-between rounded-xl px-3 text-base">
              เข้าสู่ระบบ / สมัครสมาชิก <SoonBadge />
            </DropdownMenuItem>

            <DropdownMenuSeparator />
            {/* สายด่วนอยู่ในเมนูเสมอ ไม่ต้องเลื่อนลงไปหาท้ายเว็บ */}
            <DropdownMenuItem
              asChild
              className="min-h-11 rounded-xl px-3 text-base focus:bg-blush"
            >
              <a href="tel:1323">
                <Phone className="size-4" aria-hidden="true" />
                สายด่วนสุขภาพจิต 1323
              </a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export default NavBar;
