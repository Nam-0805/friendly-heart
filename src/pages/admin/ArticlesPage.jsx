import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router";
import { getCategories } from "@/api/categories";
import { getAdminPosts } from "@/api/posts";
import AdminHeader from "@/components/admin/AdminHeader";
import { primaryButton } from "@/components/admin/buttonStyles";
import DeleteArticleDialog from "@/components/admin/DeleteArticleDialog";
import LoadMessage from "@/components/admin/LoadMessage";
import OptionSelect from "@/components/admin/OptionSelect";
import RowActions from "@/components/admin/RowActions";
import SearchInput from "@/components/admin/SearchInput";
import StatusBadge from "@/components/admin/StatusBadge";
import { useLoad } from "@/lib/useLoad";
import { usePageTitle } from "@/lib/usePageTitle";

const ALL = "all"; // ไม่กรองเรื่องนั้น

const statusOptions = [
  { value: ALL, label: "ทุกสถานะ" },
  { value: "published", label: "เผยแพร่แล้ว" },
  { value: "draft", label: "ฉบับร่าง" },
];

// ความกว้างแต่ละคอลัมน์ (ชื่อเรื่อง / หมวด / สถานะ / ปุ่ม) ใช้ทั้งหัวตารางและทุกแถว จึงตรงกัน
const columns = "md:grid-cols-[minmax(0,1fr)_8rem_8rem_5.5rem]";

async function loadArticles() {
  const posts = await getAdminPosts();
  const categories = await getCategories();
  return { posts, categories };
}

// หน้าจัดการบทความ: /admin/articles
function ArticlesPage() {
  const { data, hasError, reload } = useLoad(loadArticles);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState(ALL);
  const [category, setCategory] = useState(ALL);
  const [postToDelete, setPostToDelete] = useState(null); // บทความที่กำลังถามยืนยันว่าจะลบ
  const [isConfirming, setIsConfirming] = useState(false);
  usePageTitle("จัดการบทความ");

  if (!data) return <LoadMessage hasError={hasError} onRetry={reload} />;

  const categoryOptions = [
    { value: ALL, label: "ทุกหมวดหมู่" },
    ...data.categories.map(({ name }) => ({ value: name, label: name })),
  ];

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
      <AdminHeader title="จัดการบทความ">
        <Link to="/admin/articles/new" className={primaryButton}>
          <Plus className="size-4" aria-hidden="true" /> สร้างบทความ
        </Link>
      </AdminHeader>

      <div className="px-6 py-8 lg:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between">
          <SearchInput label="ค้นหาชื่อบทความ" value={keyword} onChange={setKeyword} />
          <div className="grid grid-cols-2 gap-3 md:w-88">
            <OptionSelect
              aria-label="กรองตามสถานะ"
              value={status}
              onChange={setStatus}
              options={statusOptions}
              className="rounded-full border-cocoa/15 px-5"
            />
            <OptionSelect
              aria-label="กรองตามหมวดหมู่"
              value={category}
              onChange={setCategory}
              options={categoryOptions}
              className="rounded-full border-cocoa/15 px-5"
            />
          </div>
        </div>

        <p role="status" className="mt-6 text-sm text-cocoa-soft">
          {visiblePosts.length} บทความ
        </p>

        {visiblePosts.length > 0 ? (
          <div className="mt-2 overflow-hidden rounded-3xl border border-cocoa/10 bg-white">
            {/* หัวตาราง (มือถือซ่อน เพราะข้อมูลเรียงลงมาแทน) */}
            <div
              aria-hidden="true"
              className={`hidden gap-4 border-b border-cocoa/10 px-6 py-3 text-sm text-cocoa-soft md:grid ${columns}`}
            >
              <span>ชื่อบทความ</span>
              <span>หมวดหมู่</span>
              <span>สถานะ</span>
            </div>
            <ul>
              {visiblePosts.map((post) => (
                <li
                  key={post.id}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-4 py-3 even:bg-paper md:px-6 md:py-2 ${columns}`}
                >
                  <h2 className="line-clamp-2 leading-relaxed font-semibold break-words">
                    {/* เผยแพร่แล้วกดชื่อไปดูหน้าจริงได้ ฉบับร่างยังไม่มีหน้าให้ดู */}
                    {post.status === "published" ? (
                      <Link to={`/post/${post.id}`} className="underline-offset-4 hover:underline">
                        {post.title}
                      </Link>
                    ) : (
                      post.title
                    )}
                  </h2>
                  {/* มือถือ: หมวดกับสถานะอยู่บรรทัดเดียวใต้ชื่อ / จอใหญ่: contents ทำให้แยกเป็น 2 คอลัมน์ */}
                  <div className="row-start-2 mt-1.5 flex flex-wrap items-center gap-2 text-sm md:contents">
                    <span className="break-words">{post.category ?? "ไม่มีหมวด"}</span>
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
          <div className="mt-2 rounded-3xl border border-cocoa/10 bg-white px-6 py-14 text-center text-cocoa-soft">
            {data.posts.length === 0 ? (
              <p>ยังไม่มีบทความ กดสร้างบทความเพื่อเริ่มเรื่องแรกได้เลย</p>
            ) : (
              <>
                <p>ไม่พบบทความที่ตรงกับที่ค้นหา</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-2 min-h-11 px-4 font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
                >
                  ล้างตัวกรอง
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
