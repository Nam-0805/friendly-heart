import { useState } from "react";
import { Bell } from "lucide-react";
import { Link } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockNotifications } from "@/data/notifications";
import Avatar from "./Avatar";
import { useLanguage } from "@/language/LanguageContext";

// กระดิ่งบน NavBar: กดดูรายการแจ้งเตือน กดแต่ละรายการแล้วไปที่บทความนั้น
function NotificationMenu() {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter((item) => !item.isRead).length;

  function markAsRead(id) {
    setNotifications(notifications.map((item) => (item.id === id ? { ...item, isRead: true } : item)));
  }

  function markAllAsRead(event) {
    event.preventDefault(); // กดแล้วยังเปิดรายการค้างไว้
    setNotifications(notifications.map((item) => ({ ...item, isRead: true })));
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={unreadCount > 0 ? t("การแจ้งเตือน ยังไม่ได้อ่าน {unreadCount} รายการ", { unreadCount }) : t("การแจ้งเตือน")}
        className="relative grid size-11 place-items-center rounded-full text-cocoa-soft hover:bg-cocoa/5 hover:text-cocoa"
      >
        <Bell className="size-5" aria-hidden="true" />
        {/* จุดเล็ก ๆ พอให้รู้ว่ามีเรื่องใหม่ ไม่ใส่ตัวเลขให้รู้สึกเร่ง */}
        {unreadCount > 0 && (
          <span className="absolute top-2.5 right-2.5 size-2.5 rounded-full border-2 border-paper bg-rose" />
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        collisionPadding={16}
        className="w-88 max-w-[calc(100vw-2rem)] rounded-2xl bg-surface p-1.5 text-cocoa"
      >
        <DropdownMenuLabel className="px-3 py-2 text-base font-semibold text-cocoa">
          {t("การแจ้งเตือน")} <span className="text-sm font-normal text-cocoa-soft">{t("(ตัวอย่าง)")}</span>
        </DropdownMenuLabel>

        {notifications.map((item) => (
          <DropdownMenuItem
            key={item.id}
            asChild
            onSelect={() => markAsRead(item.id)}
            className="items-start gap-3 rounded-xl px-3 py-3 focus:bg-sage-light"
          >
            <Link to={`/post/${item.postId}`}>
              <Avatar className="size-10" />
              <span className="min-w-0 flex-1 leading-relaxed">
                <strong className="font-semibold">{t(item.name)}</strong> {t(item.action)} “{t(item.postTitle)}”
                <span className="block text-cocoa-soft">{t(item.time)}</span>
              </span>
              {!item.isRead && (
                <span className="mt-2 size-2 shrink-0 rounded-full bg-rose">
                  <span className="sr-only">{t("ยังไม่ได้อ่าน")}</span>
                </span>
              )}
            </Link>
          </DropdownMenuItem>
        ))}

        {unreadCount > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={markAllAsRead}
              className="min-h-11 justify-center rounded-xl font-semibold text-leaf focus:bg-sage-light"
            >
              {t("ทำเครื่องหมายว่าอ่านแล้วทั้งหมด")}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default NotificationMenu;
