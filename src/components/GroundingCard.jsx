import { Eye } from "lucide-react";

// ขั้นตอนของเทคนิค 5-4-3-2-1
const steps = [
  "มองหาของที่เห็น 5 อย่าง",
  "สัมผัส 4 อย่าง",
  "เสียงที่ได้ยิน 3 อย่าง",
  "กลิ่น 2 อย่าง",
  "รสที่รู้สึก 1 อย่าง",
];

function GroundingCard() {
  return (
    <div className="rounded-3xl bg-butter/50 p-6 shadow-sm">
      <h3 className="flex items-center gap-2 font-hand text-lg font-bold">
        <Eye className="size-5 shrink-0" aria-hidden="true" />
        กลับมาอยู่กับตอนนี้ 5-4-3-2-1
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-cocoa-soft">{steps.join(" · ")}</p>
    </div>
  );
}

export default GroundingCard;
