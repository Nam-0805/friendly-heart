import AdminHeader from "@/components/admin/AdminHeader";
import { primaryButton } from "@/components/admin/buttonStyles";
import ResetPasswordForm from "@/components/member/ResetPasswordForm";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// หน้าเปลี่ยนรหัสผ่านในแผงแอดมิน: /admin/reset-password
function AdminResetPasswordPage() {
  const { t } = useLanguage();
  usePageTitle(t("เปลี่ยนรหัสผ่าน"));

  return (
    <>
      <AdminHeader title={t("เปลี่ยนรหัสผ่าน")}>
        <button type="submit" form="reset-password-form" className={primaryButton}>
          {t("เปลี่ยนรหัสผ่าน")}
        </button>
      </AdminHeader>
      <div className="max-w-xl px-6 py-8 lg:px-12">
        <ResetPasswordForm id="reset-password-form" />
      </div>
    </>
  );
}

export default AdminResetPasswordPage;
