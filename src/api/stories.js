import { initialStories } from "@/data/stories";

// เรื่องในสวน เก็บไว้ในตัวแปร เปลี่ยนหน้าแล้วเรื่องที่เขียนยังอยู่ แต่รีเฟรชแล้วหาย (ยังไม่มี Backend)
let stories = initialStories;

export function getStories() {
  return stories;
}

// ทั้งสองฟังก์ชันคืนรายการล่าสุด ให้เอาไปใส่ใน state ต่อได้เลย
export function addStory(newStory) {
  stories = [newStory, ...stories]; // เรื่องใหม่อยู่บนสุด
  return stories;
}

export function deleteStory(id) {
  stories = stories.filter((story) => story.id !== id);
  return stories;
}
