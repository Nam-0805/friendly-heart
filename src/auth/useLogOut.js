import { toast } from "sonner";
import { useAuth } from "./AuthContext";
import { useLanguage } from "@/language/LanguageContext";

// ออกจากระบบพร้อมแจ้งเตือน ใช้ทั้งบน NavBar และแผงแอดมิน
export function useLogOut() {
  const { t } = useLanguage();
  const { logOut } = useAuth();
  return () => {
    logOut();
    toast.success(t("ออกจากระบบแล้ว"), { description: t("แวะมาพักใจได้เสมอนะ") });
  };
}
