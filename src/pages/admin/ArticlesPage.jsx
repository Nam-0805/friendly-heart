import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router";
import { getCategories } from "@/api/categories";
import { getAdminPosts } from "@/api/posts";
import { useAuth } from "@/auth/AuthContext";
import AdminHeader from "@/components/admin/AdminHeader";
import { primaryButton } from "@/components/admin/buttonStyles";
import DeleteArticleDialog from "@/components/admin/DeleteArticleDialog";
import LoadMessage from "@/components/admin/LoadMessage";
import OptionSelect from "@/components/admin/OptionSelect";
import RowActions from "@/components/admin/RowActions";
import SearchInput from "@/components/admin/SearchInput";
import StatusBadge from "@/components/admin/StatusBadge";
import { postStatuses } from "@/data/postStatuses";
import { useLoad } from "@/lib/useLoad";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

const ALL = "all"; // ไม่กรองเรื่องนั้น

const statusOptions = [
  { value: ALL, label: "ทุกสถานะ" },
  ...Object.entries(postStatuses).map(([value, label]) => ({ value, label })),
];

// ความกว้างแต่ละคอลัมน์ (ชื่อเรื่อง / หมวด / สถานะ / ปุ่ม) ใช้ทั้งหัวตารางและทุกแถว จึงตรงกัน
const columns = "md:grid-cols-[minmax(0,1fr)_8rem_8rem_5.5rem]";

async function loadArticles(email) {
  const allPosts = await getAdminPosts();
  const categories = await getCategories();
  // ฉบับร่างของสมาชิกคนอื่นยังเป็นเรื่องส่วนตัว แอดมินเห็นเมื่อเขาส่งมาให้ตรวจ
  const posts = allPosts.filter(
    (post) => post.status !== "draft" || !post.authorEmail || post.authorEmail === email
  );
  return { posts, categories };
}

// หน้าจัดการบทความ: /admin/articles
function ArticlesPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { data, hasError, reload } = useLoad(loadArticles, user.email);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState(ALL);
  const [category, setCategory] = useState(ALL);
  const [postToDelete, setPostToDelete] = useState(null); // บทความที่กำลังถามยืนยันว่าจะลบ
  const [isConfirming, setIsConfirming] = useState(false);
  usePageTitle(t("จัดการบทความ"));

  if (!data) return <LoadMessage hasError={hasError} onRetry={reload} />;

  const categoryOptions = [
    { value: ALL, label: t("ทุกหมวดหมู่") },
    ...data.categories.map(({ name }) => ({ value: name, label: name })),
  ];

  const pendingCount = data.posts.filter((post) => post.status === "pending").length;

  // ต้องตรงทุกเงื่อนไขที่เลือกไว้
  const visiblePosts = data.posts.filter(
    (post) =>
      post.title.toLowerCase().includes(keyword.trim().toLowerCase()) &&
      (status === ALL || post.status === status) &&
      (category === ALL || post.category === category)
  );

  function clearFilters() {
    setKeyword("");
    setStatus(ALL);
    setCategory(ALL);
  }

  return (
    <>
      <AdminHeader title={t("จัดการบทความ")}>
        <Link to="/admin/articles/new" className={primaryButton}>
          <Plus className="size-4" aria-hidden="true" /> {t("สร้างบทความ")}
        </Link>
      </AdminHeader>

      <div className="px-6 py-8 lg:px-12">
        {pendingCount > 0 && status !== "pending" && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 rounded-2xl bg-sky px-5 py-2">
            <p>{t("มี {count} บทความรอตรวจ", { count: pendingCount })}</p>
            <button
              type="button"
              onClick={() => {
                clearFilters();
                setStatus("pending");
              }}
              className="min-h-11 font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
            >
              {t("แสดงเฉพาะที่รอตรวจ")}
            </button>
          </div>
        )}
        <div className="flex flex-col gap-3 md:flex-row md:justify-between">
          <SearchInput label={t("ค้นหาชื่อบทความ")} value={keyword} onChange={setKeyword} />
          <div className="grid grid-cols-2 gap-3 md:w-88">
            <OptionSelect
              aria-label={t("กรองตามสถานะ")}
              value={status}
              onChange={setStatus}
              options={statusOptions}
              className="rounded-full border-cocoa/15 px-5"
            />
            <OptionSelect
              aria-label={t("กรองตามหมวดหมู่")}
              value={category}
              onChange={setCategory}
              options={categoryOptions}
              className="rounded-full border-cocoa/15 px-5"
            />
          </div>
        </div>

        <p role="status" className="mt-6 text-sm text-cocoa-soft">
          {t("{count} บทความ", { count: visiblePosts.length })}
        </p>

        {visiblePosts.length > 0 ? (
          <div className="mt-2 overflow-hidden rounded-3xl border border-cocoa/10 bg-surface">
            {/* หัวตาราง (มือถือซ่อน เพราะข้อมูลเรียงลงมาแทน) */}
            <div
              aria-hidden="true"
              className={`hidden gap-4 border-b border-cocoa/10 px-6 py-3 text-sm text-cocoa-soft md:grid ${columns}`}
            >
              <span>{t("ชื่อบทความ")}</span>
              <span>{t("หมวดหมู่")}</span>
              <span>{t("สถานะ")}</span>
            </div>
            <ul>
              {visiblePosts.map((post) => (
                <li
                  key={post.id}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-4 py-3 even:bg-paper md:px-6 md:py-2 ${columns}`}
                >
                  <h2 className="leading-relaxed font-semibold break-words">
                    {/* เผยแพร่แล้วกดชื่อไปดูหน้าจริงได้ สถานะอื่นยังไม่มีหน้าให้ดู */}
                    {post.status === "published" ? (
                      <Link to={`/post/${post.id}`} className="underline-offset-4 hover:underline">
                        {post.title}
                      </Link>
                    ) : (
                      post.title
                    )}
                    {post.authorEmail && (
                      <span className="block text-sm font-normal text-cocoa-soft">{t("โดย {author}", { author: post.author })}</span>
                    )}
                  </h2>
                  {/* มือถือ: หมวดกับสถานะอยู่บรรทัดเดียวใต้ชื่อ / จอใหญ่: contents ทำให้แยกเป็น 2 คอลัมน์ */}
                  <div className="row-start-2 mt-1.5 flex flex-wrap items-center gap-2 text-sm md:contents">
                    <span className="break-words">{t(post.category ?? "ไม่มีหมวด")}</span>
                    <span>
                      <StatusBadge status={post.status} />
                    </span>
                  </div>
                  <div className="row-span-2 md:row-span-1">
                    <RowActions
                      name={post.title}
                      editTo={`/admin/articles/${post.id}/edit`}
                      onDelete={() => {
                        setPostToDelete(post);
                        setIsConfirming(true);
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-2 rounded-3xl border border-cocoa/10 bg-surface px-6 py-14 text-center text-cocoa-soft">
            {data.posts.length === 0 ? (
              <p>{t("ยังไม่มีบทความ กดสร้างบทความเพื่อเริ่มเรื่องแรกได้เลย")}</p>
            ) : (
              <>
                <p>{t("ไม่พบบทความที่ตรงกับที่ค้นหา")}</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-2 min-h-11 px-4 font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
                >
                  {t("ล้างตัวกรอง")}
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <DeleteArticleDialog
        post={postToDelete}
        open={isConfirming}
        onOpenChange={setIsConfirming}
        onDeleted={reload}
      />
    </>
  );
}

export default ArticlesPage;
