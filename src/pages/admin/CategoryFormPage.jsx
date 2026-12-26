import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { createCategory, getCategories, updateCategory } from "@/api/categories";
import FormField from "@/components/auth/FormField";
import AdminHeader from "@/components/admin/AdminHeader";
import { primaryButton } from "@/components/admin/buttonStyles";
import LoadMessage from "@/components/admin/LoadMessage";
import { useLoad } from "@/lib/useLoad";
import { usePageTitle } from "@/lib/usePageTitle";
import NotFoundPage from "../NotFoundPage";

const RESERVED_NAME = "ทั้งหมด"; // เป็นปุ่ม "ดูทุกหมวด" บนหน้าแรกอยู่แล้ว

function CategoryForm({ category, categories }) {
  const navigate = useNavigate();
  const [name, setName] = useState(category?.name ?? "");
  const [error, setError] = useState("");

  function checkName(newName) {
    if (!newName) return "กรอกชื่อหมวดหมู่ก่อนนะ";
    const isTaken = categories.some(
      (item) => item.id !== category?.id && item.name.toLowerCase() === newName.toLowerCase()
    );
    if (isTaken || newName === RESERVED_NAME) return "มีชื่อนี้อยู่แล้ว ลองใช้ชื่ออื่นนะ";
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newName = name.trim();
    const newError = checkName(newName);
    setError(newError);
    if (newError) return document.getElementById("name").focus();

    try {
      if (category) await updateCategory(category.id, newName);
      else await createCategory(newName);
    } catch {
      return toast.error("บันทึกไม่สำเร็จ", { description: "ลองกดบันทึกอีกครั้งนะ" });
    }
    toast.success(category ? "แก้ไขหมวดหมู่แล้ว" : "สร้างหมวดหมู่แล้ว", { description: newName });
    navigate("/admin/categories");
  }

  return (
    <form id="category-form" onSubmit={handleSubmit} noValidate>
      <FormField
        label="ชื่อหมวดหมู่"
        name="name"
        maxLength={30}
        autoComplete="off"
        placeholder="เช่น นอนหลับดี"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setError("");
        }}
        error={error}
      />
    </form>
  );
}

// หน้าสร้างหมวดหมู่: /admin/categories/new และหน้าแก้ไข: /admin/categories/:categoryId/edit
function CategoryFormPage() {
  const { categoryId } = useParams(); // หน้าสร้างไม่มี categoryId ใน URL
  const { data: categories, hasError, reload } = useLoad(getCategories);
  const title = categoryId ? "แก้ไขหมวดหมู่" : "สร้างหมวดหมู่";
  usePageTitle(title);

  if (!categories) return <LoadMessage hasError={hasError} onRetry={reload} />;

  const category = categories.find(({ id }) => String(id) === categoryId);
  if (categoryId && !category) return <NotFoundPage message="ไม่มีหมวดหมู่นี้ อาจถูกลบไปแล้ว" />;

  return (
    <>
      <AdminHeader title={title}>
        {/* ปุ่มอยู่นอกฟอร์ม จึงบอกด้วย form="..." ว่าจะส่งฟอร์มไหน */}
        <button type="submit" form="category-form" className={primaryButton}>
          บันทึก
        </button>
      </AdminHeader>
      <div className="max-w-xl px-6 py-8 lg:px-12">
        <CategoryForm category={category} categories={categories} />
      </div>
    </>
  );
}

export default CategoryFormPage;
