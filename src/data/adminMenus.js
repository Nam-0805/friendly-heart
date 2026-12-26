import { Bell, FileText, FolderOpen, KeyRound, UserRound } from "lucide-react";

// เมนูของแผงแอดมิน ใช้ทั้ง Sidebar (จอใหญ่) และเมนูมือถือ
export const adminMenus = [
  { label: "จัดการบทความ", to: "/admin/articles", icon: FileText },
  { label: "จัดการหมวดหมู่", to: "/admin/categories", icon: FolderOpen },
  { label: "โปรไฟล์", to: "/admin/profile", icon: UserRound },
  { label: "การแจ้งเตือน", to: "/admin/notifications", icon: Bell },
  { label: "เปลี่ยนรหัสผ่าน", to: "/admin/reset-password", icon: KeyRound },
];
