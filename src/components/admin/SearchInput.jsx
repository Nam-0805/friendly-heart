import { Search } from "lucide-react";

// ช่องค้นหาในหน้ารายการ พิมพ์แล้วกรองทันที
function SearchInput({ label, value, onChange }) {
  return (
    <div className="relative min-w-0 flex-1">
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        placeholder={label}
        className="h-12 w-full rounded-full border border-cocoa/15 bg-surface pr-5 pl-12 text-base placeholder:text-cocoa-soft"
      />
      <Search
        className="pointer-events-none absolute top-3.5 left-4 size-5 text-cocoa-soft"
        aria-hidden="true"
      />
    </div>
  );
}

export default SearchInput;
