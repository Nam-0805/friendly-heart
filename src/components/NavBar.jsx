import { Menu, Phone, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "../assets/logo-icon.png";

// ข้อมูลเมนู (ตอนนี้กำหนด active ไว้ตายตัวก่อน เพราะยังไม่มี logic)
const menus = [
  { label: "หน้าแรก", href: "#", active: true },
  { label: "บทความ", href: "#articles" },
  { label: "สวนเรื่องดี ๆ", href: "#stories" },
  { label: "พักใจ", href: "#breathe" },
  { label: "เกี่ยวกับเรา", href: "#about" },
];

// ป้ายบอกว่าฟีเจอร์นี้ยังไม่เปิดใช้
function SoonBadge() {
  return <span className="rounded-full bg-butter/60 px-2 py-0.5 text-xs text-cocoa">เร็ว ๆ นี้</span>;
}

function NavBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-cocoa/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        {/* ซ้าย: โลโก้ */}
        <a href="/" className="flex shrink-0 items-center gap-2">
          <img src={logo} alt="" className="h-10 w-auto" />
          {/* จอเล็กซ่อนชื่อ (แต่โปรแกรมอ่านหน้าจอยังอ่านได้) ไม่ให้แถบเมนูล้นจอ */}
          <span className="sr-only font-hand text-2xl font-bold text-rose sm:not-sr-only">
            Friendly Heart
          </span>
        </a>

        {/* กลาง: เมนู (ซ่อนบนจอเล็ก) */}
        <nav className="hidden h-full items-center gap-1 lg:flex">
          {menus.map((menu) => (
            <a
              key={menu.label}
              href={menu.href}
              className={`flex h-full items-center border-b-2 px-3 text-sm transition ${
                menu.active
                  ? "border-sage-dark font-bold text-cocoa"
                  : "border-transparent text-cocoa-soft hover:text-cocoa"
              }`}
            >
              {menu.label}
            </a>
          ))}
        </nav>

        {/* ขวา (จอใหญ่): ค้นหา + บัญชี ยังไม่เปิดใช้ จึงกดไม่ได้และแสดงแบบเบา ๆ */}
        <div className="hidden shrink-0 items-center gap-1 text-sm text-cocoa-soft lg:flex">
          <button type="button" disabled aria-label="ค้นหา (เร็ว ๆ นี้)" className="p-2">
            <Search className="size-5 opacity-60" />
          </button>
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
                  menu.active ? "font-bold" : ""
                }`}
              >
                <a href={menu.href}>{menu.label}</a>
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
