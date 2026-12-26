// ช่องกรอก 1 ช่อง: ชื่อช่อง + input + ข้อความเตือนสีแดงข้างใต้
function FormField({ label, name, error, ...inputProps }) {
  return (
    <div>
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`mt-1.5 block h-12 w-full rounded-2xl border bg-white px-4 text-base placeholder:text-cocoa-soft disabled:bg-cocoa/5 disabled:text-cocoa-soft ${
          error ? "border-rose" : "border-cocoa/15"
        }`}
        {...inputProps}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-rose">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
