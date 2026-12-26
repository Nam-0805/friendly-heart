import { replaceCategoryInPosts } from "./posts";

// หมวดหมู่ของบทความ (mock data) ชื่อต้องสะกดตรงกับ category ใน posts.json
// เก็บไว้ในตัวแปร รีเฟรชแล้วกลับเป็นเหมือนเดิม
// เขียนเป็น async ไว้เลย วันหลังเปลี่ยนไปเรียก API จริงแล้วหน้าอื่นไม่ต้องแก้
let categories = [
  { id: 1, name: "กำลังใจ" },
  { id: 2, name: "รักตัวเอง" },
  { id: 3, name: "ใจสงบ" },
  { id: 4, name: "เรื่องเล่า" },
];

export async function getCategories() {
  return categories;
}

export async function createCategory(name) {
  const id = Math.max(0, ...categories.map((category) => category.id)) + 1;
  categories = [...categories, { id, name }];
}

export async function updateCategory(id, name) {
  const oldCategory = categories.find((category) => category.id === id);
  await replaceCategoryInPosts(oldCategory.name, name); // บทความในหมวดนี้เปลี่ยนชื่อหมวดตาม
  categories = categories.map((category) => (category.id === id ? { id, name } : category));
}

export async function deleteCategory(id) {
  const oldCategory = categories.find((category) => category.id === id);
  await replaceCategoryInPosts(oldCategory.name, null); // บทความยังอยู่ แต่กลายเป็นไม่มีหมวด
  categories = categories.filter((category) => category.id !== id);
}
