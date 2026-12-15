// ชนิดดอกไม้ของทั้งเว็บ (ใช้ร่วมกันทั้งสวนใน Hero, ดอกไม้แซมขอบ และสวนเรื่องดี ๆ)
// สีกลีบ, สีเกสร, จำนวนกลีบ, ความกว้างกลีบ, โอกาสสุ่มได้
export const FLOWER_TYPES = [
  { petals: ["#FFD98A", "#FFE2A3", "#FCCB6E"], center: "#B8865E", count: 12, width: 0.42, weight: 34 },
  { petals: ["#F2B8C1", "#E9A0AE"], center: "#FFF3D6", count: 5, width: 0.9, weight: 22 },
  { petals: ["#FFFFFF"], center: "#FFD98A", count: 12, width: 0.34, weight: 22 },
  { petals: ["#C9DDB0", "#B5CF94"], center: "#FFFFFF", count: 6, width: 0.6, weight: 12 },
  { petals: ["#F6C977"], center: "#B8865E", count: 0, width: 0, weight: 10 }, // ดอกกลมเล็ก
];

export const TOTAL_WEIGHT = FLOWER_TYPES.reduce((sum, type) => sum + type.weight, 0);

// สีก้าน ใบ และหญ้า
export const STEM_COLOR = "#A9C98A";
export const LEAF_COLOR = "#C9DDB0";
export const GRASS_COLOR = "rgba(150,185,120,.7)";
