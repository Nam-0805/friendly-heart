import { ShoppingBag } from "lucide-react";
import { Link } from "react-router";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// หน้าช้อปปิ้งฮีลใจ: ยังไม่เปิด จึงบอกตรง ๆ ว่าเร็ว ๆ นี้
function ShoppingPage() {
  const { t } = useLanguage();
  usePageTitle(t("ช้อปปิ้งฮีลใจ"));

  return (
    <main className="grid min-h-[70vh] place-items-center bg-stories px-6 py-20 text-center">
      <div className="flex flex-col items-center">
        <span className="grid size-28 place-items-center rounded-full bg-butter/60">
          <ShoppingBag className="size-12 text-leaf motion-safe:animate-floaty" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-hand text-3xl font-bold md:text-5xl">{t("ช้อปปิ้งฮีลใจ")}</h1>
        <p className="mt-4 rounded-full bg-sage px-5 py-1.5 font-hand text-lg font-bold">{t("เร็ว ๆ นี้")}</p>
        <p className="mt-4 max-w-md leading-relaxed text-cocoa-soft">
          {t("เรากำลังเลือกของเล็ก ๆ ที่ช่วยให้ใจอุ่นขึ้น เปิดเมื่อไหร่จะบอกตรงนี้นะ")}
        </p>
        <Link to="/" className="mt-8 rounded-full bg-fern px-7 py-3 font-semibold text-white hover:bg-fern-dark">
          {t("กลับหน้าแรก")}
        </Link>
      </div>
    </main>
  );
}

export default ShoppingPage;
