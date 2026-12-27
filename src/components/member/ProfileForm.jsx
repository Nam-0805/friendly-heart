import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { validateProfile } from "@/auth/validate";
import FormField from "@/components/auth/FormField";
import AvatarPicker from "./AvatarPicker";
import { useLanguage } from "@/language/LanguageContext";

const MAX_BIO = 120;

// ฟอร์มโปรไฟล์ ใช้ทั้งหน้าสมาชิกและหน้าแอดมิน (แอดมินมีช่องแนะนำตัวเพิ่ม)
// id: ให้ปุ่มบันทึกที่อยู่นอกฟอร์มส่งฟอร์มนี้ได้ด้วย <button form="id"> / children = ปุ่มในฟอร์ม
function ProfileForm({ id, hasBio, children }) {
  const { t } = useLanguage();
  const { user, updateProfile } = useAuth();
  // form คือฉบับร่าง แก้ได้เรื่อย ๆ ข้อมูลจริงใน user จะเปลี่ยนเมื่อกดบันทึก
  const [form, setForm] = useState({
    name: user.name,
    username: user.username,
    avatar: user.avatar,
    bio: user.bio,
  });
  const [errors, setErrors] = useState({});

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
    else toast.success(t("บันทึกโปรไฟล์แล้ว"), { description: t("ข้อมูลของคุณอัปเดตเรียบร้อย") });
  }

  return (
    <form id={id} onSubmit={handleSubmit} noValidate className="space-y-5">
      <AvatarPicker
        value={form.avatar}
        // ใช้ค่าล่าสุด (current) เพราะการเปิดรูปใช้เวลา ระหว่างนั้นอาจพิมพ์ช่องอื่นอยู่
        onChange={(avatar) => setForm((current) => ({ ...current, avatar }))}
      />
      <FormField
        label={t("ชื่อ")}
        name="name"
        autoComplete="name"
        maxLength={50}
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        label={t("ชื่อผู้ใช้")}
        name="username"
        autoComplete="username"
        autoCapitalize="none"
        value={form.username}
        onChange={handleChange}
        error={errors.username}
      />
      <FormField label={t("อีเมล (แก้ไขไม่ได้)")} name="email" type="email" value={user.email} disabled />
      {hasBio && (
        <FormField
          label={t("แนะนำตัว (ไม่เกิน {MAX_BIO} ตัวอักษร)", { MAX_BIO })}
          name="bio"
          multiline
          rows={4}
          maxLength={MAX_BIO}
          placeholder={t("เล่าเรื่องของคุณสั้น ๆ")}
          value={form.bio}
          onChange={handleChange}
        />
      )}
      {children}
    </form>
  );
}

export default ProfileForm;
