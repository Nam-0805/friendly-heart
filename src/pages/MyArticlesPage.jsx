import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router";
import { getMyPosts } from "@/api/posts";
import { useAuth } from "@/auth/AuthContext";
import { primaryButton } from "@/components/admin/buttonStyles";
import DeleteArticleDialog from "@/components/admin/DeleteArticleDialog";
import LoadMessage from "@/components/admin/LoadMessage";
import RowActions from "@/components/admin/RowActions";
import StatusBadge from "@/components/admin/StatusBadge";
import { useLoad } from "@/lib/useLoad";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

// หน้าบทความของฉัน: /my-articles (เห็นเฉพาะบทความที่ตัวเองเขียน)
function MyArticlesPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { data: posts, hasError, reload } = useLoad(getMyPosts, user.email);
  const [postToDelete, setPostToDelete] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);
  usePageTitle(t("บทความของฉัน"));

  if (!posts) return <LoadMessage hasError={hasError} onRetry={reload} />;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 tabIndex={-1} className="font-hand text-3xl font-bold">
          {t("บทความของฉัน")}
        </h1>
        <Link to="/my-articles/new" className={primaryButton}>
          <Plus className="size-4" aria-hidden="true" /> {t("เขียนบทความ")}
        </Link>
      </div>
      <p className="mt-4 rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
        {t("เขียนเสร็จแล้วส่งให้แอดมินตรวจ ผ่านแล้วจะขึ้นหน้าแรก ตอนนี้เป็นระบบทดลอง บทความจะหายเมื่อรีเฟรชหน้าเว็บ")}
      </p>

      {posts.length > 0 ? (
        <ul className="mt-4 divide-y divide-cocoa/10">
          {posts.map((post) => (
            <li key={post.id} className="flex items-center gap-4 py-4">
              <div className="min-w-0 flex-1">
                <h2 className="leading-relaxed font-semibold break-words">
                  {post.status === "published" ? (
                    <Link to={`/post/${post.id}`} className="underline-offset-4 hover:underline">
                      {post.title}
                    </Link>
                  ) : (
                    post.title
                  )}
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-cocoa-soft">
                  <StatusBadge status={post.status} />
                  {t(post.category ?? "ยังไม่ได้เลือกหมวด")}
                </div>
                {post.status === "returned" && (
                  <p className="mt-2 text-sm leading-relaxed break-words">{t("แอดมินบอกว่า:")} {post.reviewNote}</p>
                )}
              </div>
              <RowActions
                name={post.title}
                editTo={`/my-articles/${post.id}/edit`}
                onDelete={() => {
                  setPostToDelete(post);
                  setIsConfirming(true);
                }}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-14 text-center text-cocoa-soft">
          {t("ยังไม่มีบทความ มีเรื่องไหนอยากเล่าให้คนอื่นฟังไหม")}
        </p>
      )}

      <DeleteArticleDialog
        post={postToDelete}
        open={isConfirming}
        onOpenChange={setIsConfirming}
        onDeleted={reload}
      />
    </>
  );
}

export default MyArticlesPage;
