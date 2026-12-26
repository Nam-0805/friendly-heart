// ป้ายสถานะบทความ: จุดทึบ = เผยแพร่แล้ว / จุดโปร่ง = ฉบับร่าง (ไม่ได้บอกด้วยสีอย่างเดียว)
function StatusBadge({ status }) {
  const isPublished = status === "published";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        isPublished ? "bg-sage/50" : "bg-butter/60"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-2 rounded-full border border-current ${isPublished ? "bg-current" : ""}`}
      />
      {isPublished ? "เผยแพร่แล้ว" : "ฉบับร่าง"}
    </span>
  );
}

export default StatusBadge;
