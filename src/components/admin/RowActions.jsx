import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { useLanguage } from "@/language/LanguageContext";

// ปุ่มแก้ไขและลบท้ายแต่ละรายการ name = ชื่อรายการ ให้โปรแกรมอ่านหน้าจอรู้ว่าเป็นของอันไหน
function RowActions({ name, editTo, onDelete }) {
  const { t } = useLanguage();
  return (
    <div className="flex shrink-0">
      <Link
        to={editTo}
        aria-label={t("แก้ไข {name}", { name })}
        title={t("แก้ไข")}
        className="grid size-11 place-items-center rounded-full text-cocoa-soft hover:bg-sage-light hover:text-cocoa"
      >
        <Pencil className="size-5" aria-hidden="true" />
      </Link>
      <button
        type="button"
        onClick={onDelete}
        aria-label={t("ลบ {name}", { name })}
        title={t("ลบ")}
        className="grid size-11 place-items-center rounded-full text-cocoa-soft hover:bg-blush hover:text-rose"
      >
        <Trash2 className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}

export default RowActions;
