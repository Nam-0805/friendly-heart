import { useLanguage } from "@/language/LanguageContext";

// ช่องกรอก 1 ช่อง: ชื่อช่อง + input + ข้อความเตือนสีแดงข้างใต้
// multiline = ใช้ช่องหลายบรรทัด (textarea) แทน input
function FormField({ label, name, error, multiline, ...inputProps }) {
  const { t } = useLanguage();
  const Input = multiline ? "textarea" : "input";

  return (
    <div>
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      <Input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`mt-1.5 block w-full rounded-2xl border bg-surface px-4 text-base placeholder:text-cocoa-soft disabled:bg-cocoa/5 disabled:text-cocoa-soft ${
          multiline ? "py-3 leading-relaxed" : "h-12"
        } ${
          error ? "border-rose" : "border-cocoa/15"
        }`}
        {...inputProps}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-rose">
          {t(error)}
        </p>
      )}
    </div>
  );
}

export default FormField;
