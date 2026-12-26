import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";
import { deleteCategory, getCategories } from "@/api/categories";
import { getAdminPosts } from "@/api/posts";
import AdminHeader from "@/components/admin/AdminHeader";
import { primaryButton } from "@/components/admin/buttonStyles";
import LoadMessage from "@/components/admin/LoadMessage";
import RowActions from "@/components/admin/RowActions";
import SearchInput from "@/components/admin/SearchInput";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useLoad } from "@/lib/useLoad";
import { usePageTitle } from "@/lib/usePageTitle";

// หมวดหมู่ทั้งหมด พร้อมจำนวนบทความในแต่ละหมวด
async function loadCategories() {
  const posts = await getAdminPosts();
  const categories = await getCategories();
  return categories.map((category) => ({
    ...category,
    postCount: posts.filter((post) => post.category === category.name).length,
  }));
}

// หน้าจัดการหมวดหมู่: /admin/categories
function CategoriesPage() {
  const { data: categories, hasError, reload } = useLoad(loadCategories);
  const [keyword, setKeyword] = useState("");
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);
  usePageTitle("จัดการหมวดหมู่");

  if (!categories) return <LoadMessage hasError={hasError} onRetry={reload} />;

  const visibleCategories = categories.filter(({ name }) =>
    name.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  async function handleDelete() {
    try {
      await deleteCategory(categoryToDelete.id);
      reload();
      toast.success("ลบหมวดหมู่แล้ว", { description: categoryToDelete.name });
    } catch {
      toast.error("ลบไม่สำเร็จ", { description: "ลองใหม่อีกครั้งนะ" });
    }
  }

  return (
    <>
      <AdminHeader title="จัดการหมวดหมู่">
        <Link to="/admin/categories/new" className={primaryButton}>
          <Plus className="size-4" aria-hidden="true" /> สร้างหมวดหมู่
        </Link>
      </AdminHeader>

      <div className="px-6 py-8 lg:px-12">
        <div className="flex">
          <SearchInput label="ค้นหาหมวดหมู่" value={keyword} onChange={setKeyword} />
        </div>

        <p role="status" className="mt-6 text-sm text-cocoa-soft">
          {visibleCategories.length} หมวดหมู่
        </p>

        {visibleCategories.length > 0 ? (
          <ul className="mt-2 overflow-hidden rounded-3xl border border-cocoa/10 bg-white">
            {visibleCategories.map((category) => (
              <li key={category.id} className="flex items-center gap-4 px-4 py-3 even:bg-paper md:px-6">
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold break-words">{category.name}</h2>
                  <p className="text-sm text-cocoa-soft">{category.postCount} บทความ</p>
                </div>
                <RowActions
                  name={category.name}
                  editTo={`/admin/categories/${category.id}/edit`}
                  onDelete={() => {
                    setCategoryToDelete(category);
                    setIsConfirming(true);
                  }}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 rounded-3xl border border-cocoa/10 bg-white px-6 py-14 text-center text-cocoa-soft">
            {categories.length === 0 ? "ยังไม่มีหมวดหมู่ กดสร้างหมวดหมู่ได้เลย" : "ไม่พบหมวดหมู่ ลองคำอื่นดูนะ"}
          </p>
        )}

      </div>

      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="ลบหมวดหมู่นี้ไหม?"
        description={
          categoryToDelete?.postCount > 0
            ? `“${categoryToDelete.name}” มี ${categoryToDelete.postCount} บทความ บทความจะยังอยู่ แต่กลายเป็นไม่มีหมวด`
            : `“${categoryToDelete?.name}” จะหายไปจากตัวเลือกหมวดหมู่`
        }
        confirmLabel="ลบ"
        onConfirm={handleDelete}
        isDanger
      />
    </>
  );
}

export default CategoriesPage;
