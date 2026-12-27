// บัญชีตัวอย่าง (mock data) ไว้ลองเข้าสู่ระบบ และลองสมัครด้วยอีเมลซ้ำ
// role: "admin" เปิดแผงแอดมินได้ / "member" เขียนบทความส่งให้แอดมินตรวจ
export const demoAdmin = {
  name: "เพื่อนใจดี",
  username: "friend",
  email: "friend@example.com",
  password: "heart1234",
  avatar: null, // null = ยังไม่มีรูป ให้แสดงรูป default
  bio: "",
  role: "admin",
};

export const demoMember = {
  name: "ใบไม้",
  username: "baimai",
  email: "member@example.com",
  password: "heart1234",
  avatar: null,
  bio: "",
  role: "member",
};
