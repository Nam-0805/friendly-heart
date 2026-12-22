import { useEffect, useState } from "react";
import axios from "axios";
import { LoaderCircle } from "lucide-react";
import BlogCard from "./BlogCard";
import CategoryFilter from "./CategoryFilter";
import { formatDate } from "@/lib/formatDate";

const API_URL = "https://blog-post-project-api.vercel.app/posts";
const POSTS_PER_PAGE = 6;

// Highlight = ดูทุกหมวด ส่วนชื่ออื่นต้องสะกดตรงกับหมวดใน Server
const ALL_CATEGORIES = "Highlight";
const categories = [ALL_CATEGORIES, "Cat", "Inspiration", "General"];

// สีปกวนไปเรื่อย ๆ: เหลือง ชมพู เขียว ครีม
const coverColors = ["bg-butter/60", "bg-blush", "bg-sage/40", "bg-[#F3E6D6]"];

function ArticleSection() {
  const [posts, setPosts] = useState([]);
  const [selected, setSelected] = useState(ALL_CATEGORIES);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0); // เพิ่มเลขนี้ = สั่งให้โหลดใหม่

  // ดึงบทความจาก Server ตอนเปิดเว็บ และดึงใหม่ทุกครั้งที่เปลี่ยนหมวด เปลี่ยนหน้า หรือกดลองใหม่
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setIsLoading(true);
      setHasError(false);
      try {
        const response = await axios.get(API_URL, {
          params: {
            page,
            limit: POSTS_PER_PAGE,
            // Highlight ไม่ใช่หมวดจริงใน Server จึงไม่ส่ง category ไป (axios ข้ามค่า undefined ให้เอง)
            category: selected === ALL_CATEGORIES ? undefined : selected,
          },
          signal: controller.signal,
        });
        const { posts: newPosts, currentPage, totalPages } = response.data;
        // หน้าแรก: เริ่มรายการใหม่ / หน้าถัดไป: ต่อท้ายของเดิม
        setPosts((oldPosts) => (page === 1 ? newPosts : [...oldPosts, ...newPosts]));
        setHasMore(currentPage < totalPages);
        setIsLoading(false);
      } catch {
        // ถ้าเรายกเลิก Request เอง ไม่นับว่าเป็น error
        if (controller.signal.aborted) return;
        setHasError(true);
        setIsLoading(false);
      }
    }

    fetchPosts();

    // เปลี่ยนหมวดก่อนโหลดเสร็จ: ยกเลิก Request เก่า ข้อมูลหมวดเก่าจะได้ไม่มาทับ
    return () => controller.abort();
  }, [selected, page, retryCount]);

  // เปลี่ยนหมวด: ล้างของเก่าแล้วเริ่มที่หน้า 1 ใหม่
  function handleSelectCategory(category) {
    setSelected(category);
    setPage(1);
    setPosts([]);
    setHasMore(false);
  }

  return (
    <section id="articles" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      {/* หัวข้อ */}
      <h2 className="font-hand text-3xl font-bold md:text-4xl">บทความ</h2>
      <p className="mt-2 text-sm text-cocoa-soft md:text-base">มาค่อย ๆ ลองอ่านอย่างช้า ๆ กัน</p>

      {/* ตัวกรองหมวด (มือถือเป็น Dropdown / จอใหญ่เป็นปุ่ม) */}
      <div className="mt-8">
        <CategoryFilter
          categories={categories}
          selected={selected}
          onSelect={handleSelectCategory}
          label="กรองตามหมวดหมู่"
        />
      </div>

      {/* การ์ด: มือถือ 1 คอลัมน์ (อยู่กึ่งกลาง) / ตั้งแต่ md ขึ้นไป 2 คอลัมน์ */}
      <div className="mt-6 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 md:justify-items-stretch">
        {posts.map((post, index) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={formatDate(post.date)}
            coverColor={coverColors[index % coverColors.length]}
          />
        ))}
      </div>

      {/* ระหว่างรอ Server (ยังไม่มีการ์ดเลย: เผื่อที่ว่างไว้ หน้าเว็บจะได้ไม่กระโดด) */}
      {isLoading && (
        <div
          role="status"
          className={`flex flex-col items-center justify-center gap-3 text-cocoa-soft ${
            posts.length === 0 ? "min-h-96" : "mt-10"
          }`}
        >
          <LoaderCircle className="size-9 text-leaf motion-safe:animate-spin" aria-hidden="true" />
          Loading...
        </div>
      )}

      {hasError && (
        <div role="alert" className="mt-10 text-center text-cocoa-soft">
          <p>โหลดบทความไม่สำเร็จ ลองใหม่อีกครั้งนะ</p>
          <button
            type="button"
            onClick={() => setRetryCount(retryCount + 1)}
            className="mt-3 min-h-11 rounded-full bg-sage px-6 text-sm font-semibold text-cocoa hover:bg-sage-dark"
          >
            ลองใหม่
          </button>
        </div>
      )}

      {/* ซ่อนปุ่มเมื่อกำลังโหลด หรือไม่มีบทความเหลือให้โหลดแล้ว */}
      {hasMore && !isLoading && !hasError && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            className="min-h-11 px-4 font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
          >
            View more
          </button>
        </div>
      )}
    </section>
  );
}

export default ArticleSection;
