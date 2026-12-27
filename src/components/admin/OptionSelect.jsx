import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/language/LanguageContext";

// Dropdown เลือก 1 อย่าง options = [{ value, label }]
// className ใช้ปรับรูปทรง เช่น ตัวกรองเป็นทรงแคปซูล ช่องในฟอร์มเป็นมุมมน
function OptionSelect({ value, onChange, options, placeholder, className, ...triggerProps }) {
  const { t } = useLanguage();

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={`w-full bg-surface text-base text-cocoa shadow-none data-[size=default]:h-12 data-placeholder:text-cocoa-soft ${className}`}
        {...triggerProps}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position="popper" className="rounded-2xl bg-surface p-1 text-cocoa">
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="min-h-11 rounded-xl pl-3 text-base focus:bg-sage-light"
          >
            {t(option.label)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default OptionSelect;
