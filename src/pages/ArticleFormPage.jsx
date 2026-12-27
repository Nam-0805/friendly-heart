import { useParams } from "react-router";
import { getCategories } from "@/api/categories";
import { getAdminPostById } from "@/api/posts";
import { useAuth } from "@/auth/AuthContext";
import ArticleForm from "@/components/admin/ArticleForm";
import LoadMessage from "@/components/admin/LoadMessage";
import { useLoad } from "@/lib/useLoad";
import { usePageTitle } from "@/lib/usePageTitle";
import NotFoundPage from "./NotFoundPage";

// โหลดหมวดหมู่ให้เลือก และบทความเดิม (เฉพาะตอนแก้ไข)
async function loadFormData(postId) {
  const categories = await getCategories();
  const post = postId ? await getAdminPostById(postId) : null;
  return { categories, post };
}

// หน้าเขียนและแก้ไขบทความ
// แอดมิน (isAdmin): /admin/articles/new และ /admin/articles/:postId/edit
// สมาชิก: /my-articles/new และ /my-articles/:postId/edit
function ArticleFormPage({ isAdmin = false }) {
  const { user } = useAuth();
  const { postId } = useParams(); // หน้าสร้างไม่มี postId ใน URL
  const { data, hasError, reload } = useLoad(loadFormData, postId);
  usePageTitle(postId ? "แก้ไขบทความ" : "เขียนบทความ");

  if (!data) return <LoadMessage hasError={hasError} onRetry={reload} />;

  const { post, categories } = data;
  // แอดมินแก้ได้ทุกบทความ สมาชิกแก้ได้เฉพาะของตัวเอง
  const canEdit = post && (isAdmin || post.authorEmail === user.email);
  if (postId && !canEdit) return <NotFoundPage message="ไม่มีบทความนี้ อาจถูกลบไปแล้ว" />;

  return <ArticleForm post={post} categories={categories} isAdmin={isAdmin} />;
}

export default ArticleFormPage;
