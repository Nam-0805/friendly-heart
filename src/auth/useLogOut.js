import { toast } from "sonner";
import { useAuth } from "./AuthContext";

// ออกจากระบบพร้อมแจ้งเตือน ใช้ทั้งบน NavBar และแผงแอดมิน
export function useLogOut() {
  const { logOut } = useAuth();
  return () => {
    logOut();
    toast.success("ออกจากระบบแล้ว", { description: "แวะมาพักใจได้เสมอนะ" });
  };
}
