import { Bell, FileText, FolderOpen } from "lucide-react";
import { memberMenus } from "./memberMenus";

const [profile, resetPassword] = memberMenus;

// เมนูของแผงแอดมิน ใช้ทั้ง Sidebar (จอใหญ่) และเมนูมือถือ
export const adminMenus = [
  { label: "จัดการบทความ", to: "/admin/articles", icon: FileText },
  { label: "จัดการหมวดหมู่", to: "/admin/categories", icon: FolderOpen },
  { ...profile, to: "/admin/profile" },
  { label: "การแจ้งเตือน", to: "/admin/notifications", icon: Bell },
  { ...resetPassword, to: "/admin/reset-password" },
];
