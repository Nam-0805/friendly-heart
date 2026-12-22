import { Heart, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import logo from "../assets/logo-full.png";

const footerLinks = [
  { label: "เรื่องราว", to: "/#articles" },
  { label: "สวนเรื่องดี ๆ", to: "/#stories" },
  { label: "พักใจ", to: "/#breathe" },
  { label: "เกี่ยวกับเรา", to: "/#about" },
];

function Footer() {
  return (
    <footer id="about" className="bg-peach">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
          {/* โลโก้ */}
          <Link to="/" className="shrink-0">
            <img src={logo} alt="Friendly Heart หน้าแรก" className="h-20 w-auto" />
          </Link>

          {/* ลิงก์ 2 คอลัมน์ */}
          <nav aria-label="เมนูท้ายเว็บ" className="md:border-l md:border-cocoa/15 md:pl-8">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-rose hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ข้อความแจ้ง */}
          <p className="flex flex-1 items-start justify-center gap-2 text-sm text-cocoa-soft md:items-center md:justify-start">
            <ShieldCheck className="size-5 shrink-0" aria-hidden="true" />
            Friendly Heart เป็นพื้นที่ให้กำลังใจ ไม่ได้แทนการปรึกษาผู้เชี่ยวชาญ
          </p>

          {/* สายด่วน */}
          <a
            href="tel:1323"
            className="flex shrink-0 items-center gap-4 rounded-3xl bg-white px-6 py-4 text-left shadow-sm transition hover:shadow-md"
          >
            <Phone className="size-6" aria-hidden="true" />
            <span>
              <span className="block text-xs text-cocoa-soft">ต้องการคุยกับใครสักคน · 24 ชม.</span>
              <span className="text-2xl font-bold">1323</span>
            </span>
          </a>
        </div>

        <p className="mt-10 flex items-center justify-center gap-1 border-t border-cocoa/10 pt-6 text-xs text-cocoa-soft md:justify-start">
          Made with <Heart className="size-3 fill-heart text-heart" aria-label="love" /> by Nami
        </p>
      </div>
    </footer>
  );
}

export default Footer;
