import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { validateResetPassword } from "@/auth/validate";
import FormField from "@/components/auth/FormField";
import ConfirmPasswordDialog from "@/components/member/ConfirmPasswordDialog";
import { usePageTitle } from "@/lib/usePageTitle";

const emptyForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

// หน้าเปลี่ยนรหัสผ่าน: /reset-password
function ResetPasswordPage() {
  const { isCurrentPassword, changePassword } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isConfirming, setIsConfirming] = useState(false);
  usePageTitle("เปลี่ยนรหัสผ่าน");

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
      newErrors.currentPassword = "รหัสผ่านปัจจุบันไม่ถูกต้อง";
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
    toast.success("เปลี่ยนรหัสผ่านแล้ว", { description: "ครั้งหน้าใช้รหัสผ่านใหม่ได้เลยนะ" });
  }

  return (
    <>
      <h1 className="font-hand text-3xl font-bold">เปลี่ยนรหัสผ่าน</h1>
      <p className="mt-4 rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
        ตอนนี้เป็นระบบทดลอง อย่าใช้รหัสผ่านจริงของคุณนะ รีเฟรชหน้าเว็บแล้วจะกลับเป็นเหมือนเดิม
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <FormField
          label="รหัสผ่านปัจจุบัน"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
          error={errors.currentPassword}
        />
        <FormField
          label="รหัสผ่านใหม่"
          name="newPassword"
          type="password"
          placeholder="อย่างน้อย 8 ตัว"
          autoComplete="new-password"
          value={form.newPassword}
          onChange={handleChange}
          error={errors.newPassword}
        />
        <FormField
          label="ยืนยันรหัสผ่านใหม่"
          name="confirmPassword"
          type="password"
          placeholder="พิมพ์รหัสผ่านใหม่อีกครั้ง"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <button
          type="submit"
          className="mt-2 min-h-12 w-full rounded-full bg-sage px-10 font-semibold hover:bg-sage-dark sm:w-auto"
        >
          เปลี่ยนรหัสผ่าน
        </button>
      </form>

      <ConfirmPasswordDialog open={isConfirming} onOpenChange={setIsConfirming} onConfirm={handleConfirm} />
    </>
  );
}

export default ResetPasswordPage;
