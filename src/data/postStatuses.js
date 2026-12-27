// สถานะของบทความ เรียงตามลำดับการทำงาน
// สมาชิก: draft → pending → (returned → pending) → published
export const postStatuses = {
  draft: "ฉบับร่าง",
  pending: "รอตรวจ",
  returned: "ขอให้ปรับ",
  published: "เผยแพร่แล้ว",
};
