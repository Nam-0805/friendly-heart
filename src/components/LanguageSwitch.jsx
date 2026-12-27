import { useLanguage } from "@/language/LanguageContext";

const languages = [
  { id: "th", label: "ไทย" },
  { id: "en", label: "ENG" },
];

// ปุ่มสลับภาษา: ภาษาที่ใช้อยู่ตัวหนาสีเข้ม อีกภาษาสีอ่อนกว่า
function LanguageSwitch() {
  const { lang, changeLanguage } = useLanguage();

  return (
    <div role="group" aria-label="ภาษา / Language" className="flex shrink-0 items-center">
      {languages.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          lang={id}
          onClick={() => changeLanguage(id)}
          aria-pressed={lang === id}
          className={`min-h-11 min-w-11 rounded-full px-1.5 text-[15px] transition hover:bg-sage-light ${
            lang === id ? "font-bold text-cocoa" : "text-cocoa-soft"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitch;
