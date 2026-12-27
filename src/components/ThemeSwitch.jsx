import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "@/lib/theme";
import { useLanguage } from "@/language/LanguageContext";

const label = "sr-only xl:not-sr-only"; // จอเล็กเหลือแค่ไอคอน แต่โปรแกรมอ่านหน้าจอยังอ่านชื่อได้

// ปุ่มสลับกลางวัน/กลางคืน: บอกโหมดที่จะเปลี่ยนไป (CSS เป็นคนเลือกว่าจะโชว์อันไหน จึงไม่ต้องมี state)
function ThemeSwitch() {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid h-11 min-w-11 shrink-0 place-items-center rounded-full bg-[#2C225C] px-3 text-[15px] font-bold whitespace-nowrap text-[#FFE29A] transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 dark:bg-[#F2C94C] dark:text-[#3B2E26]"
    >
      <span className="flex items-center gap-1.5 dark:hidden">
        <Moon className="size-4.5" aria-hidden="true" /> <span className={label}>{t("กลางคืน")}</span>
      </span>
      <span className="hidden items-center gap-1.5 dark:flex">
        <Sun className="size-4.5" aria-hidden="true" /> <span className={label}>{t("กลางวัน")}</span>
      </span>
    </button>
  );
}

export default ThemeSwitch;
