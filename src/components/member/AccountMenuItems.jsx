import { LayoutDashboard, LogOut } from "lucide-react";
import { Link } from "react-router";
import { useLogOut } from "@/auth/useLogOut";
import { useAuth } from "@/auth/AuthContext";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { memberMenus } from "@/data/memberMenus";
import { useLanguage } from "@/language/LanguageContext";

const itemStyle = "min-h-11 gap-3 rounded-xl px-3 text-base focus:bg-sage-light";

// รายการเมนูบัญชี ใช้ทั้งในเมนูชื่อผู้ใช้ (จอใหญ่) และเมนูมือถือ
function AccountMenuItems() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const logOut = useLogOut();

  return (
    <>
      {memberMenus.map(({ label, to, icon: Icon }) => (
        <DropdownMenuItem key={to} asChild className={itemStyle}>
          <Link to={to}>
            <Icon aria-hidden="true" /> {t(label)}
          </Link>
        </DropdownMenuItem>
      ))}
      {user?.role === "admin" && (
        <DropdownMenuItem asChild className={itemStyle}>
          <Link to="/admin">
            <LayoutDashboard aria-hidden="true" /> {t("แผงแอดมิน")}
          </Link>
        </DropdownMenuItem>
      )}
      <DropdownMenuSeparator />
      <DropdownMenuItem onSelect={logOut} className={itemStyle}>
        <LogOut aria-hidden="true" /> {t("ออกจากระบบ")}
      </DropdownMenuItem>
    </>
  );
}

export default AccountMenuItems;
