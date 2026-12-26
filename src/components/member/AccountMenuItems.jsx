import { LayoutDashboard, LogOut } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { memberMenus } from "@/data/memberMenus";

const itemStyle = "min-h-11 gap-3 rounded-xl px-3 text-base focus:bg-sage-light";

// รายการเมนูบัญชี ใช้ทั้งในเมนูชื่อผู้ใช้ (จอใหญ่) และเมนูมือถือ
function AccountMenuItems() {
  const { logOut } = useAuth();

  function handleLogOut() {
    logOut();
    toast.success("ออกจากระบบแล้ว", { description: "แวะมาพักใจได้เสมอนะ" });
  }

  return (
    <>
      {memberMenus.map(({ label, to, icon: Icon }) => (
        <DropdownMenuItem key={to} asChild className={itemStyle}>
          <Link to={to}>
            <Icon aria-hidden="true" /> {label}
          </Link>
        </DropdownMenuItem>
      ))}
      {/* ยังไม่มีหน้าแอดมิน จึงกดไม่ได้และบอกไว้ตรง ๆ */}
      <DropdownMenuItem disabled className={`${itemStyle} text-cocoa-soft data-disabled:opacity-100`}>
        <LayoutDashboard aria-hidden="true" /> แผงแอดมิน
        <span className="ml-auto text-xs">เร็ว ๆ นี้</span>
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem onSelect={handleLogOut} className={itemStyle}>
        <LogOut aria-hidden="true" /> ออกจากระบบ
      </DropdownMenuItem>
    </>
  );
}

export default AccountMenuItems;
