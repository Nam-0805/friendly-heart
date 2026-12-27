import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { useAuth } from "@/auth/AuthContext";
import { validateSignUp } from "@/auth/validate";
import AuthCard from "@/components/auth/AuthCard";
import FormField from "@/components/auth/FormField";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// หน้าสมัครสมาชิก: /signup
function SignUpPage() {
  const { t } = useLanguage();
  const { user, signUp } = useAuth();
  const location = useLocation(); // location.state.from = หน้าที่กดมา ส่งต่อให้หน้าเข้าสู่ระบบ
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  usePageTitle(t("สมัครสมาชิก"));

  // ใช้ฟังก์ชันเดียวกับทุกช่อง: name ของ input บอกว่ากำลังแก้ช่องไหน
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined }); // เริ่มแก้แล้ว เอาข้อความเตือนของช่องนั้นออก
  }

  function handleSubmit(event) {
    event.preventDefault(); // ไม่ให้หน้าเว็บรีโหลด

    // ตรวจรูปแบบก่อน ถ้าผ่านหมดค่อยลองสมัคร (ซึ่งจะตรวจว่าซ้ำไหม)
    let newErrors = validateSignUp(form);
    if (Object.keys(newErrors).length === 0) newErrors = signUp(form);
    setErrors(newErrors);

    const firstError = Object.keys(newErrors)[0];
    if (firstError) document.getElementById(firstError).focus(); // พาไปช่องแรกที่ต้องแก้
    else setIsSuccess(true);
  }

  if (user) return <Navigate to={location.state?.from ?? "/"} replace />; // เข้าสู่ระบบอยู่แล้ว ไม่ต้องสมัครอีก

  if (isSuccess) {
    return (
      <AuthCard>
        <div className="flex flex-col items-center text-center">
          <CircleCheck className="size-16 text-leaf" strokeWidth={1.5} aria-hidden="true" />
          <div role="status">
            <h1 className="mt-6 font-hand text-3xl font-bold">{t("สมัครสมาชิกสำเร็จ")}</h1>
            <p className="mt-3 text-cocoa-soft">{t("ยินดีต้อนรับนะ {name} เข้าสู่ระบบได้เลย", { name: form.name.trim() })}</p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => navigate("/login", { state: { ...location.state, email: form.email.trim() } })}
            className="mt-8 min-h-12 rounded-full bg-sage px-8 font-semibold hover:bg-sage-dark"
          >
            {t("ไปต่อ")}
          </button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard>
      <h1 className="text-center font-hand text-3xl font-bold">{t("สมัครสมาชิก")}</h1>
      <p className="mt-6 rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
        {t("ตอนนี้เป็นระบบทดลอง บัญชีจะหายเมื่อรีเฟรชหน้าเว็บ อย่าใช้รหัสผ่านจริงของคุณนะ")}
      </p>

      {/* noValidate: ปิดข้อความเตือนของเบราว์เซอร์ ใช้ข้อความภาษาไทยของเราแทน */}
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <FormField
          label={t("ชื่อ")}
          name="name"
          placeholder={t("ชื่อที่อยากให้เราเรียก")}
          autoComplete="name"
          maxLength={50}
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <FormField
          label={t("ชื่อผู้ใช้")}
          name="username"
          placeholder={t("ภาษาอังกฤษ เช่น sunny_day")}
          autoComplete="username"
          autoCapitalize="none"
          value={form.username}
          onChange={handleChange}
          error={errors.username}
        />
        <FormField
          label={t("อีเมล")}
          name="email"
          type="email"
          placeholder="name@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          label={t("รหัสผ่าน")}
          name="password"
          type="password"
          placeholder={t("อย่างน้อย 8 ตัว")}
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <button
          type="submit"
          className="mt-2 min-h-12 w-full rounded-full bg-sage px-8 font-semibold hover:bg-sage-dark"
        >
          {t("สมัครสมาชิก")}
        </button>
      </form>

      <p className="mt-6 text-center text-cocoa-soft">
        {t("มีบัญชีอยู่แล้ว?")}{" "}
        <Link
          to="/login"
          state={location.state}
          className="inline-block py-2 font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
        >
          {t("เข้าสู่ระบบ")}
        </Link>
      </p>
    </AuthCard>
  );
}

export default SignUpPage;
