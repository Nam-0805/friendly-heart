// แปลงวันที่แบบ ISO 8601 จาก Server ให้อ่านง่าย
// "2024-09-11T00:00:00.000Z" → "11 September 2024"
export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC", // Server ส่งเวลามาเป็น UTC ถ้าไม่ระบุ บางประเทศจะเห็นวันที่คลาดไป 1 วัน
  });
}
