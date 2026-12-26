import ResetPasswordForm from "@/components/member/ResetPasswordForm";
import { usePageTitle } from "@/lib/usePageTitle";

// หน้าเปลี่ยนรหัสผ่าน: /reset-password
function ResetPasswordPage() {
  usePageTitle("เปลี่ยนรหัสผ่าน");

  return (
    <>
      <h1 className="mb-4 font-hand text-3xl font-bold">เปลี่ยนรหัสผ่าน</h1>
      <ResetPasswordForm>
        <button
          type="submit"
          className="mt-2 min-h-12 w-full rounded-full bg-sage px-10 font-semibold hover:bg-sage-dark sm:w-auto"
        >
          เปลี่ยนรหัสผ่าน
        </button>
      </ResetPasswordForm>
    </>
  );
}

export default ResetPasswordPage;
