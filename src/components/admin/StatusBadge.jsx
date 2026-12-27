import { Circle, CircleCheck, Clock, Undo2 } from "lucide-react";
import { postStatuses } from "@/data/postStatuses";
import { useLanguage } from "@/language/LanguageContext";

const styles = {
  draft: { icon: Circle, color: "bg-butter/60" },
  pending: { icon: Clock, color: "bg-sky" },
  returned: { icon: Undo2, color: "bg-blush" },
  published: { icon: CircleCheck, color: "bg-sage/50" },
};

// ป้ายสถานะบทความ: มีทั้งสี ไอคอน และข้อความ (ไม่ได้บอกด้วยสีอย่างเดียว)
function StatusBadge({ status }) {
  const { t } = useLanguage();
  const { icon: Icon, color } = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap text-cocoa ${color}`}
    >
      <Icon className="size-3.5" aria-hidden="true" /> {t(postStatuses[status])}
    </span>
  );
}

export default StatusBadge;
