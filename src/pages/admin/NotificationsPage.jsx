import { Link } from "react-router";
import AdminHeader from "@/components/admin/AdminHeader";
import { secondaryButton } from "@/components/admin/buttonStyles";
import Avatar from "@/components/member/Avatar";
import { adminNotifications } from "@/data/notifications";
import { usePageTitle } from "@/lib/usePageTitle";

// หน้าการแจ้งเตือนของแอดมิน: /admin/notifications
function NotificationsPage() {
  usePageTitle("การแจ้งเตือน");

  return (
    <>
      <AdminHeader title="การแจ้งเตือน" />
      <div className="px-6 py-6 lg:px-12">
        <p className="text-sm text-cocoa-soft">รายการตัวอย่าง ยังไม่ใช่ข้อมูลจากคนอ่านจริง</p>
        <ul className="divide-y divide-cocoa/10">
          {adminNotifications.map((item) => (
            <li key={item.id} className="flex items-start gap-4 py-5">
              <Avatar className="size-11" />
              <div className="min-w-0 flex-1 leading-relaxed">
                <p>
                  <strong className="font-semibold">{item.name}</strong> {item.action} “{item.postTitle}”
                </p>
                {item.comment && <p className="mt-1 text-cocoa-soft">“{item.comment}”</p>}
                <p className="mt-1 text-sm text-cocoa-soft">{item.time}</p>
              </div>
              <Link
                to={`/post/${item.postId}`}
                aria-label={`ดูบทความ ${item.postTitle}`}
                className={`shrink-0 ${secondaryButton}`}
              >
                ดู
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default NotificationsPage;
