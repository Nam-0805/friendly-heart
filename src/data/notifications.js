// การแจ้งเตือนตัวอย่าง (mock data) วันหลังมี Backend ค่อยเปลี่ยนไปดึงจาก Server
// postId = บทความที่จะเปิดเมื่อกดการแจ้งเตือนนั้น
export const mockNotifications = [
  {
    id: 1,
    name: "Nami",
    action: "ลงบทความใหม่",
    postTitle: "ดอกไม้ไม่ได้บานพร้อมกันทุกดอก",
    postId: 6,
    time: "2 ชั่วโมงที่แล้ว",
    isRead: false,
  },
  {
    id: 2,
    name: "ฝ้าย",
    action: "แสดงความคิดเห็นในบทความ",
    postTitle: "วันที่ไม่ไหว ก็พักได้นะ",
    postId: 1,
    time: "5 ชั่วโมงที่แล้ว",
    isRead: false,
  },
  {
    id: 3,
    name: "ต้นกล้า",
    action: "แสดงความคิดเห็นในบทความ",
    postTitle: "หายใจแบบกล่อง 4-4-4-4",
    postId: 3,
    time: "เมื่อวาน",
    isRead: true,
  },
];
