import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { demoAccount } from "@/auth/demoAccount";
import { validateLogin } from "@/auth/validate";
import AuthCard from "@/components/auth/AuthCard";
import FormField from "@/components/auth/FormField";
import { usePageTitle } from "@/lib/usePageTitle";

// หน้าเข้าสู่ระบบ: /login
function LoginPage() {
  const { user, logIn } = useAuth();
  const { state } = useLocation(); // from = หน้าที่กดมา, email = อีเมลที่เพิ่งสมัครเสร็จ
  const [form, setForm] = useState({ email: state?.email ?? "", password: "" });
  const [errors, setErrors] = useState({});
  usePageTitle("เข้าสู่ระบบ");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  }

  function handleSubmit(event) {
    event.preventDefault();

    let newErrors = validateLogin(form);
    if (Object.keys(newErrors).length === 0) newErrors = logIn(form);
    setErrors(newErrors);

    const firstError = Object.keys(newErrors)[0];
    if (firstError) document.getElementById(firstError).focus();
    else toast.success("เข้าสู่ระบบแล้ว", { description: "ดีใจที่ได้เจอกันนะ" });
  }

  // เข้าสู่ระบบสำเร็จ user จะมีค่า: พากลับไปหน้าที่กดมา (เช่น บทความที่อ่านค้างอยู่) ถ้าไม่มีก็ไปหน้าแรก
  if (user) return <Navigate to={state?.from ?? "/"} replace />;

  return (
    <AuthCard>
      <h1 className="text-center font-hand text-3xl font-bold">เข้าสู่ระบบ</h1>
      <p className="mt-6 rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
        ตอนนี้เป็นระบบทดลอง ลองใช้บัญชีตัวอย่างได้เลย
        <br />
        อีเมล <strong>{demoAccount.email}</strong>
        <br />
        รหัสผ่าน <strong>{demoAccount.password}</strong>
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <FormField
          label="อีเมล"
          name="email"
          type="email"
          placeholder="name@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          label="รหัสผ่าน"
          name="password"
          type="password"
          placeholder="รหัสผ่านของคุณ"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <button
          type="submit"
          className="mt-2 min-h-12 w-full rounded-full bg-sage px-8 font-semibold hover:bg-sage-dark"
        >
          เข้าสู่ระบบ
        </button>
      </form>

      <p className="mt-6 text-center text-cocoa-soft">
        ยังไม่มีบัญชี?{" "}
        <Link
          to="/signup"
          state={state}
          className="inline-block py-2 font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
        >
          สมัครสมาชิก
        </Link>
      </p>
    </AuthCard>
  );
}

export default LoginPage;
