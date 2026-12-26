import ProfileForm from "@/components/member/ProfileForm";
import { usePageTitle } from "@/lib/usePageTitle";

// หน้าโปรไฟล์: /profile (อยู่ใน RequireLogin จึงมี user แน่นอน)
function ProfilePage() {
  usePageTitle("โปรไฟล์");

  return (
    <>
      <h1 className="font-hand text-3xl font-bold">โปรไฟล์</h1>
      <p className="mt-4 mb-8 rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
        ตอนนี้เป็นระบบทดลอง ข้อมูลที่แก้จะหายเมื่อรีเฟรชหน้าเว็บ
      </p>
      <ProfileForm>
        <button
          type="submit"
          className="mt-2 min-h-12 w-full rounded-full bg-sage px-10 font-semibold hover:bg-sage-dark sm:w-auto"
        >
          บันทึก
        </button>
      </ProfileForm>
    </>
  );
}

export default ProfilePage;
