import { Link } from "react-router";
import AdminHeader from "@/components/admin/AdminHeader";
import { secondaryButton } from "@/components/admin/buttonStyles";
import Avatar from "@/components/member/Avatar";
import { adminNotifications } from "@/data/notifications";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// หน้าการแจ้งเตือนของแอดมิน: /admin/notifications
function NotificationsPage() {
  const { t } = useLanguage();
  usePageTitle(t("การแจ้งเตือน"));

  return (
    <>
      <AdminHeader title={t("การแจ้งเตือน")} />
      <div className="px-6 py-6 lg:px-12">
        <p className="text-sm text-cocoa-soft">{t("รายการตัวอย่าง ยังไม่ใช่ข้อมูลจากคนอ่านจริง")}</p>
        <ul className="divide-y divide-cocoa/10">
          {adminNotifications.map((item) => (
            <li key={item.id} className="flex items-start gap-4 py-5">
              <Avatar className="size-11" />
              <div className="min-w-0 flex-1 leading-relaxed">
                <p>
                  <strong className="font-semibold">{t(item.name)}</strong> {t(item.action)} “{t(item.postTitle)}”
                </p>
                {item.comment && <p className="mt-1 text-cocoa-soft">“{t(item.comment)}”</p>}
                <p className="mt-1 text-sm text-cocoa-soft">{t(item.time)}</p>
              </div>
              <Link
                to={`/post/${item.postId}`}
                aria-label={t("ดูบทความ {postTitle}", { postTitle: item.postTitle })}
                className={`shrink-0 ${secondaryButton}`}
              >
                {t("ดู")}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default NotificationsPage;
