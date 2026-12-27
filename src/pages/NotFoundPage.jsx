import { CircleAlert } from "lucide-react";
import { Link } from "react-router";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// ใช้ทั้งตอนเข้า URL ที่ไม่มีในเว็บ และตอนเปิดบทความที่ไม่มีอยู่จริง
function NotFoundPage({
  title = "ไม่พบหน้านี้",
  message = "ลิงก์นี้อาจพิมพ์ผิด หรือหน้านี้ถูกย้ายไปแล้ว",
}) {
  const { t } = useLanguage();
  usePageTitle(t(title));

  return (
    <main className="grid min-h-[70vh] place-items-center bg-stories px-6 py-20 text-center">
      <div className="flex flex-col items-center">
        <CircleAlert className="size-16 text-rose" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="mt-6 font-hand text-3xl font-bold md:text-4xl">{t(title)}</h1>
        <p className="mt-3 text-cocoa-soft">{t(message)}</p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-sage px-7 py-3 font-semibold hover:bg-sage-dark"
        >
          {t("กลับหน้าแรก")}
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
