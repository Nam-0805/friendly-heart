import { initialStories } from "@/data/stories";

// เรื่องในสวน เก็บไว้ในตัวแปร เปลี่ยนหน้าแล้วเรื่องที่เขียนยังอยู่ แต่รีเฟรชแล้วหาย (ยังไม่มี Backend)
let stories = initialStories;
let nextSpot = initialStories.length; // ที่ว่างถัดไปในทุ่ง เพิ่มขึ้นเรื่อย ๆ ดอกเดิมจึงไม่ย้ายที่

export function getStories() {
  return stories;
}

// ทุกฟังก์ชันข้างล่างคืนรายการล่าสุด ให้เอาไปใส่ใน state ต่อได้เลย
export function addStory(newStory) {
  stories = [{ ...newStory, spot: nextSpot, comments: [] }, ...stories]; // เรื่องใหม่อยู่บนสุด
  nextSpot += 1;
  return stories;
}

export function deleteStory(id) {
  stories = stories.filter((story) => story.id !== id);
  return stories;
}

export function addComment(storyId, comment) {
  stories = stories.map((story) =>
    story.id === storyId ? { ...story, comments: [...story.comments, comment] } : story
  );
  return stories;
}
