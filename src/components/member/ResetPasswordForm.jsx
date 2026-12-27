import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { validateResetPassword } from "@/auth/validate";
import FormField from "@/components/auth/FormField";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useLanguage } from "@/language/LanguageContext";

const emptyForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

// ฟอร์มเปลี่ยนรหัสผ่าน ใช้ทั้งหน้าสมาชิกและหน้าแอดมิน
// id: ให้ปุ่มที่อยู่นอกฟอร์มส่งฟอร์มนี้ได้ / children = ปุ่มในฟอร์ม
function ResetPasswordForm({ id, children }) {
  const { t } = useLanguage();
  const { isCurrentPassword, changePassword } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isConfirming, setIsConfirming] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  }

  // ขั้นที่ 1: กดปุ่มในฟอร์ม ตรวจให้ผ่านทุกช่องก่อน แล้วค่อยเปิดกล่องถามยืนยัน
  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateResetPassword(form);
    if (Object.keys(newErrors).length === 0 && !isCurrentPassword(form.currentPassword)) {
      newErrors.currentPassword = t("รหัสผ่านปัจจุบันไม่ถูกต้อง");
    }
    setErrors(newErrors);

    const firstError = Object.keys(newErrors)[0];
    if (firstError) document.getElementById(firstError).focus();
    else setIsConfirming(true);
  }

  // ขั้นที่ 2: กดยืนยันในกล่อง จึงเปลี่ยนรหัสผ่านจริง
  function handleConfirm() {
    changePassword(form.newPassword);
    setForm(emptyForm);
    toast.success(t("เปลี่ยนรหัสผ่านแล้ว"), { description: t("ครั้งหน้าใช้รหัสผ่านใหม่ได้เลยนะ") });
  }

  return (
    <>
      <p className="rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
        {t("ตอนนี้เป็นระบบทดลอง อย่าใช้รหัสผ่านจริงของคุณนะ รีเฟรชหน้าเว็บแล้วจะกลับเป็นเหมือนเดิม")}
      </p>

      <form id={id} onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <FormField
          label={t("รหัสผ่านปัจจุบัน")}
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
          error={errors.currentPassword}
        />
        <FormField
          label={t("รหัสผ่านใหม่")}
          name="newPassword"
          type="password"
          placeholder={t("อย่างน้อย 8 ตัว")}
          autoComplete="new-password"
          value={form.newPassword}
          onChange={handleChange}
          error={errors.newPassword}
        />
        <FormField
          label={t("ยืนยันรหัสผ่านใหม่")}
          name="confirmPassword"
          type="password"
          placeholder={t("พิมพ์รหัสผ่านใหม่อีกครั้ง")}
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        {children}
      </form>

      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title={t("เปลี่ยนรหัสผ่านเลยไหม?")}
        description={t("ครั้งหน้าต้องใช้รหัสผ่านใหม่ในการเข้าสู่ระบบนะ")}
        confirmLabel={t("เปลี่ยนรหัสผ่าน")}
        onConfirm={handleConfirm}
      />
    </>
  );
}

export default ResetPasswordForm;
