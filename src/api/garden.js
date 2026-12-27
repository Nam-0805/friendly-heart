// ของที่แต่ละคนเลือกไว้ในสวน: ดอกประจำตัว และเรื่องที่กดเก็บไว้
// แยกตามอีเมล คนที่ไม่ได้เข้าสู่ระบบใช้ชื่อ "guest" ร่วมกัน (รีเฟรชแล้วหาย ยังไม่มี Backend)
const flowerOf = {}; // เช่น { "member@example.com": "daisy" }
const savedOf = {}; // เช่น { guest: [1, 3] }

export function getMyFlower(owner) {
  return flowerOf[owner] ?? null; // null = ยังไม่ได้เลือก
}

export function setMyFlower(owner, flowerId) {
  flowerOf[owner] = flowerId;
}

export function getSavedIds(owner) {
  return savedOf[owner] ?? [];
}

// กดครั้งแรก = เก็บ / กดซ้ำ = เอาออก แล้วคืนรายการล่าสุด
export function toggleSaved(owner, storyId) {
  const ids = getSavedIds(owner);
  savedOf[owner] = ids.includes(storyId) ? ids.filter((id) => id !== storyId) : [...ids, storyId];
  return savedOf[owner];
}
