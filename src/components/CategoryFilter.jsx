import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/language/LanguageContext";

// ตัวกรองหมวด ใช้ซ้ำได้ทั้งส่วนบทความและสวนเรื่องดี ๆ
// - มือถือ: Dropdown (Select ของ shadcn) เปลี่ยนหมวดผ่าน onValueChange
// - จอ md ขึ้นไป: ปุ่มเรียงกันในถาด ปุ่มที่เลือกอยู่สีเข้มกว่าถาดและกดซ้ำไม่ได้ (disabled)
function CategoryFilter({ categories, selected, onSelect, label }) {
  const { t } = useLanguage();
  return (
    <>
      {/* มือถือ: Dropdown */}
      <div className="md:hidden">
        <Select value={selected} onValueChange={onSelect}>
          <SelectTrigger
            aria-label={label}
            className="w-full rounded-full border-cocoa/15 bg-surface px-5 text-base text-cocoa shadow-none data-[size=default]:h-12"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper" className="rounded-2xl bg-surface p-1 text-cocoa">
            {categories.map((category) => (
              <SelectItem
                key={category}
                value={category}
                className="min-h-11 rounded-xl pl-3 text-base focus:bg-sage-light"
              >
                {t(category)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* จอใหญ่: ปุ่มเรียงในถาด */}
      <div
        role="group"
        aria-label={label}
        className="hidden w-fit flex-wrap gap-1 rounded-3xl bg-cocoa/5 p-1.5 md:flex"
      >
        {categories.map((category) => {
          const isActive = category === selected;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelect(category)}
              disabled={isActive}
              aria-pressed={isActive}
              className={`min-h-11 rounded-full px-5 text-sm text-cocoa transition ${
                isActive
                  ? "bg-sage font-semibold disabled:cursor-default"
                  : "hover:bg-surface/80"
              }`}
            >
              {t(category)}
            </button>
          );
        })}
      </div>
    </>
  );
}

export default CategoryFilter;
