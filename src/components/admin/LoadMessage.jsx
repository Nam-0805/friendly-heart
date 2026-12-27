import { LoaderCircle } from "lucide-react";
import { useLanguage } from "@/language/LanguageContext";

// ข้อความระหว่างรอข้อมูล หรือเมื่อโหลดไม่สำเร็จ
function LoadMessage({ hasError, onRetry }) {
  const { t } = useLanguage();
  if (!hasError) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-24 text-cocoa-soft">
        <LoaderCircle className="size-9 text-leaf motion-safe:animate-spin" aria-hidden="true" />
        Loading...
      </div>
    );
  }
  return (
    <div role="alert" className="py-24 text-center text-cocoa-soft">
      <p>{t("โหลดข้อมูลไม่สำเร็จ ลองใหม่อีกครั้งนะ")}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 min-h-11 rounded-full bg-sage px-6 text-sm font-semibold text-cocoa hover:bg-sage-dark"
      >
        {t("ลองใหม่")}
      </button>
    </div>
  );
}

export default LoadMessage;
