import { useParams } from "react-router";
import { getCategories } from "@/api/categories";
import { getAdminPostById } from "@/api/posts";
import ArticleForm from "@/components/admin/ArticleForm";
import LoadMessage from "@/components/admin/LoadMessage";
import { useLoad } from "@/lib/useLoad";
import { usePageTitle } from "@/lib/usePageTitle";
import NotFoundPage from "../NotFoundPage";

// โหลดหมวดหมู่ให้เลือก และบทความเดิม (เฉพาะตอนแก้ไข)
async function loadFormData(postId) {
  const categories = await getCategories();
  const post = postId ? await getAdminPostById(postId) : null;
  return { categories, post };
}

// หน้าสร้างบทความ: /admin/articles/new และหน้าแก้ไข: /admin/articles/:postId/edit
function ArticleFormPage() {
  const { postId } = useParams(); // หน้าสร้างไม่มี postId ใน URL
  const { data, hasError, reload } = useLoad(loadFormData, postId);
  usePageTitle(postId ? "แก้ไขบทความ" : "สร้างบทความ");

  if (!data) return <LoadMessage hasError={hasError} onRetry={reload} />;
  if (postId && !data.post) return <NotFoundPage message="ไม่มีบทความนี้ อาจถูกลบไปแล้ว" />;

  return <ArticleForm post={data.post} categories={data.categories} />;
}

export default ArticleFormPage;
