import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { validateProfile } from "@/auth/validate";
import FormField from "@/components/auth/FormField";
import AvatarPicker from "@/components/member/AvatarPicker";
import { usePageTitle } from "@/lib/usePageTitle";

// หน้าโปรไฟล์: /profile (อยู่ใน MemberLayout จึงมี user แน่นอน)
function ProfilePage() {
  const { user, updateProfile } = useAuth();
  // form คือฉบับร่าง แก้ได้เรื่อย ๆ ข้อมูลจริงใน user จะเปลี่ยนเมื่อกดบันทึก
  const [form, setForm] = useState({ name: user.name, username: user.username, avatar: user.avatar });
  const [errors, setErrors] = useState({});
  usePageTitle("โปรไฟล์");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  }

  function handleSubmit(event) {
    event.preventDefault();

    let newErrors = validateProfile(form);
    if (Object.keys(newErrors).length === 0) newErrors = updateProfile(form);
    setErrors(newErrors);

    const firstError = Object.keys(newErrors)[0];
    if (firstError) document.getElementById(firstError).focus();
    else toast.success("บันทึกโปรไฟล์แล้ว", { description: "ข้อมูลของคุณอัปเดตเรียบร้อย" });
  }

  return (
    <>
      <h1 className="font-hand text-3xl font-bold">โปรไฟล์</h1>
      <p className="mt-4 rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
        ตอนนี้เป็นระบบทดลอง ข้อมูลที่แก้จะหายเมื่อรีเฟรชหน้าเว็บ
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <AvatarPicker
          value={form.avatar}
          // ใช้ค่าล่าสุด (current) เพราะการเปิดรูปใช้เวลา ระหว่างนั้นอาจพิมพ์ช่องอื่นอยู่
          onChange={(avatar) => setForm((current) => ({ ...current, avatar }))}
        />
        <FormField
          label="ชื่อ"
          name="name"
          autoComplete="name"
          maxLength={50}
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <FormField
          label="ชื่อผู้ใช้"
          name="username"
          autoComplete="username"
          autoCapitalize="none"
          value={form.username}
          onChange={handleChange}
          error={errors.username}
        />
        <FormField label="อีเมล (แก้ไขไม่ได้)" name="email" type="email" value={user.email} disabled />
        <button
          type="submit"
          className="mt-2 min-h-12 w-full rounded-full bg-sage px-10 font-semibold hover:bg-sage-dark sm:w-auto"
        >
          บันทึก
        </button>
      </form>
    </>
  );
}

export default ProfilePage;
