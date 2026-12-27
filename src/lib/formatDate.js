// แปลงวันที่แบบ ISO 8601 ให้อ่านง่ายตามภาษาที่เลือก
// "2026-12-02T00:00:00.000Z" → "2 ธ.ค. 2569" หรือ "2 Dec 2026"
export function formatDate(isoDate, lang) {
  return new Date(isoDate).toLocaleDateString(lang === "en" ? "en-GB" : "th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC", // ข้อมูลเก็บเวลาเป็น UTC ถ้าไม่ระบุ บางประเทศจะเห็นวันที่คลาดไป 1 วัน
  });
}
