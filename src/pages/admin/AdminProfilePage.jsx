import AdminHeader from "@/components/admin/AdminHeader";
import { primaryButton } from "@/components/admin/buttonStyles";
import ProfileForm from "@/components/member/ProfileForm";
import { usePageTitle } from "@/lib/usePageTitle";

// หน้าโปรไฟล์ในแผงแอดมิน: /admin/profile
function AdminProfilePage() {
  usePageTitle("โปรไฟล์");

  return (
    <>
      <AdminHeader title="โปรไฟล์">
        {/* form="..." = ปุ่มนี้ส่งฟอร์มที่มี id ตรงกัน แม้ปุ่มจะอยู่นอกฟอร์ม */}
        <button type="submit" form="profile-form" className={primaryButton}>
          บันทึก
        </button>
      </AdminHeader>
      <div className="max-w-2xl px-6 py-8 lg:px-12">
        <ProfileForm id="profile-form" hasBio />
      </div>
    </>
  );
}

export default AdminProfilePage;
