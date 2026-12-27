import { Heart, Phone } from "lucide-react";
import { Link } from "react-router";
import { flowers, getFlowerImage } from "@/data/flowers";
import logo from "../assets/logo-full.webp";
import SupportDialog from "./SupportDialog";
import { useLanguage } from "@/language/LanguageContext";

const footerLinks = [
  { label: "บทความ", to: "/articles" },
  { label: "สวนเรื่องดี ๆ", to: "/garden" },
  { label: "พักใจ", to: "/break" },
  { label: "เกี่ยวกับเรา", to: "/about" },
];

function Footer() {
  const { t } = useLanguage();
  return (
    // ด้านบนเป็นพีชต่อจาก section สุดท้ายของทุกหน้า แล้วไล่เป็นครีม
    <footer className="bg-linear-to-b from-peach to-cream to-40%">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 pt-12 pb-8 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
        {/* โลโก้ + ข้อความแจ้ง */}
        <div className="sm:col-span-2 md:col-span-1">
          <Link to="/" className="inline-block">
            <img src={logo} alt={t("Friendly Heart หน้าแรก")} className="h-20 w-auto glow-at-night" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cocoa-soft">
            {t("Friendly Heart เป็นพื้นที่ให้กำลังใจ ไม่ได้แทนการปรึกษาผู้เชี่ยวชาญ ถ้าวันไหนใจไม่ไหวจริง ๆ อย่าลังเลที่จะขอความช่วยเหลือจากผู้เชี่ยวชาญนะ")}
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-sm font-medium">
            Made with <Heart className="size-4 fill-heart text-heart" aria-label="love" /> by Nami
          </p>
          <div className="mt-4">
            <SupportDialog />
          </div>
        </div>

        {/* ลิงก์ */}
        <nav aria-labelledby="footer-title" className="text-sm">
          <p id="footer-title" className="font-hand text-lg font-bold">
            {t("เดินชมสวน")}
          </p>
          <ul className="mt-1">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="inline-flex min-h-11 items-center hover:text-rose hover:underline"
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* สายด่วน */}
        <div className="self-start rounded-3xl bg-surface/80 p-5 shadow-sm">
          <p className="font-hand text-lg font-bold">{t("สายด่วนสุขภาพจิต")}</p>
          <a
            href="tel:1323"
            aria-label={t("โทร 1323")}
            className="mt-1 inline-flex min-h-11 items-center gap-2.5 text-3xl font-bold transition hover:text-leaf motion-safe:hover:-translate-y-0.5"
          >
            <Phone className="size-6 text-leaf" aria-hidden="true" /> 1323
          </a>
          <p className="mt-1 text-sm text-cocoa-soft">{t("ตลอด 24 ชั่วโมง โทรฟรีทั่วประเทศ")}</p>
        </div>
      </div>

      {/* แถวดอกไม้ปิดท้าย */}
      <div aria-hidden="true" className="flex items-end justify-center gap-2 pb-6 sm:gap-3">
        {flowers.slice(0, 8).map((flower) => (
          <img
            key={flower.id}
            src={getFlowerImage(flower.id)}
            alt=""
            loading="lazy"
            className="size-7.5 drop-shadow-[0_1px_1.5px_rgb(59_46_38/0.35)]"
          />
        ))}
      </div>
    </footer>
  );
}

export default Footer;
