import { FileText, KeyRound, UserRound } from "lucide-react";

// เมนูของสมาชิก ใช้ร่วมกันทั้ง Sidebar และเมนูบน NavBar แก้ที่นี่ที่เดียวเปลี่ยนทุกจุด
export const memberMenus = [
  { label: "โปรไฟล์", to: "/profile", icon: UserRound },
  { label: "บทความของฉัน", to: "/my-articles", icon: FileText },
  { label: "เปลี่ยนรหัสผ่าน", to: "/reset-password", icon: KeyRound },
];
