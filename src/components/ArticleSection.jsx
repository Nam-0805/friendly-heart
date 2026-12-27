import { useEffect, useState } from "react";
import { LoaderCircle, PenLine } from "lucide-react";
import { Link } from "react-router";
import BlogCard from "./BlogCard";
import CategoryFilter from "./CategoryFilter";
import SearchBox from "./SearchBox";
import LoginDialog from "./post/LoginDialog";
import { getCategories } from "@/api/categories";
import { getPosts } from "@/api/posts";
import { getFlowerImage } from "@/data/flowers";
import { formatDate } from "@/lib/formatDate";
import { localPost } from "@/lib/localPost";
import { useLanguage } from "@/language/LanguageContext";

// โจทย์กำหนด 6 แต่ตอนนี้มีบทความแค่ 6 เรื่อง จึงใช้ 4 ให้มีปุ่ม View more
// มีบทความเกิน 6 เรื่องแล้วค่อยเปลี่ยนเป็น 6
const POSTS_PER_PAGE = 4;

// "ทั้งหมด" = Highlight ในโจทย์ (ดูทุกหมวด) ส่วนหมวดอื่นมาจากหน้าจัดการหมวดหมู่ของแอดมิน
const ALL_CATEGORIES = "ทั้งหมด";

// สีปกวนไปเรื่อย ๆ: เหลือง ชมพู เขียว ครีม
const coverColors = ["bg-butter/60", "bg-blush", "bg-sage/40", "bg-plank/40"];

function ArticleSection() {
  const { lang, t } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([ALL_CATEGORIES]);
  const [selected, setSelected] = useState(ALL_CATEGORIES);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // เปิดหน้ามาก็กำลังโหลดเลย
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0); // เพิ่มเลขนี้ = สั่งให้โหลดใหม่

  const [isLoginOpen, setIsLoginOpen] = useState(false); // กดหัวใจแต่ยังไม่ได้เข้าสู่ระบบ

  useEffect(() => {
    getCategories().then((list) => setCategories([ALL_CATEGORIES, ...list.map(({ name }) => name)]));
  }, []);

  // ดึงบทความจาก Server ตอนเปิดเว็บ และดึงใหม่ทุกครั้งที่เปลี่ยนหมวด เปลี่ยนหน้า หรือกดลองใหม่
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setIsLoading(true);
      setHasError(false);
      try {
        const data = await getPosts({
          page,
          limit: POSTS_PER_PAGE,
          // "ทั้งหมด" ไม่ใช่หมวดจริงในข้อมูล จึงไม่ส่ง category ไป (undefined = ไม่กรอง)
          category: selected === ALL_CATEGORIES ? undefined : selected,
          signal: controller.signal,
        });
        // หน้าแรก: เริ่มรายการใหม่ / หน้าถัดไป: ต่อท้ายของเดิม
        setPosts((oldPosts) => (page === 1 ? data.posts : [...oldPosts, ...data.posts]));
        setHasMore(data.currentPage < data.totalPages);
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
    <section id="articles" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 pt-12 pb-24 md:pt-16">
      {/* หัวข้อ */}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h1 className="font-hand text-3xl font-bold md:text-5xl">{t("บทความ")}</h1>
          <p className="mt-2 text-sm text-cocoa-soft md:text-base">{t("มาค่อย ๆ ลองอ่านอย่างช้า ๆ กัน")}</p>
        </div>
        <Link
          to="/my-articles/new"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
        >
          <PenLine className="size-4" aria-hidden="true" /> {t("เขียนบทความของคุณ")}
        </Link>
      </div>

      {/* ช่องค้นหา (ค้นทุกหมวด) + ตัวกรองหมวด: มือถือเรียงบน-ล่าง / จอใหญ่อยู่แถวเดียวกัน */}
      <div className="mt-8 flex flex-col gap-3 md:flex-row-reverse md:items-center md:justify-between">
        <SearchBox />
        <CategoryFilter
          categories={categories}
          selected={selected}
          onSelect={handleSelectCategory}
          label={t("กรองตามหมวดหมู่")}
        />
      </div>

      {/* การ์ด: มือถือ 1 คอลัมน์ (อยู่กึ่งกลาง) / ตั้งแต่ md ขึ้นไป 2 คอลัมน์ */}
      <div className="mt-6 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 md:justify-items-stretch">
        {posts.map((post) => localPost(post, lang)).map((post, index) => (
          <BlogCard
            key={post.id}
            id={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={formatDate(post.date, lang)}
            likes={post.likes}
            onRequireLogin={() => setIsLoginOpen(true)}
            coverColor={coverColors[index % coverColors.length]}
          />
        ))}
      </div>

      {/* ระหว่างรอ Server (ยังไม่มีการ์ดเลย: เผื่อที่ว่างไว้สูงใกล้เคียงการ์ด 4 ใบ
          หน้าเว็บจะได้ไม่กระโดด และกดย้อนกลับจากหน้าอ่านแล้วอยู่ที่เดิม) */}
      {isLoading && (
        <div
          role="status"
          className={`flex flex-col items-center gap-3 text-cocoa-soft ${
            posts.length === 0 ? "min-h-[1840px] pt-24 md:min-h-[900px]" : "mt-10"
          }`}
        >
          <LoaderCircle className="size-9 text-leaf motion-safe:animate-spin" aria-hidden="true" />
          Loading...
        </div>
      )}

      {hasError && (
        <div role="alert" className="mt-10 text-center text-cocoa-soft">
          <p>{t("โหลดบทความไม่สำเร็จ ลองใหม่อีกครั้งนะ")}</p>
          <button
            type="button"
            onClick={() => setRetryCount(retryCount + 1)}
            className="mt-3 min-h-11 rounded-full bg-sage px-6 text-sm font-semibold text-cocoa hover:bg-sage-dark"
          >
            {t("ลองใหม่")}
          </button>
        </div>
      )}

      {/* ซ่อนปุ่มเมื่อกำลังโหลด หรือไม่มีบทความเหลือให้โหลดแล้ว */}
      {hasMore && !isLoading && !hasError && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            className="inline-flex min-h-14 items-center gap-2.5 rounded-full bg-surface px-8 font-hand text-lg font-bold text-leaf shadow-sm transition duration-300 hover:shadow-[0_10px_30px_rgb(84_102_64/0.18)] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
          >
            View more
            <img src={getFlowerImage("daisy")} alt="" className="size-6 drop-shadow-[0_1px_1.5px_rgb(59_46_38/0.35)]" />
          </button>
        </div>
      )}

      {/* ชวนไปสวนต่อ */}
      {posts.length > 0 && !isLoading && (
        <p className="mt-8 text-center text-[15px] text-cocoa-soft">
          {t("อ่านจบแล้วอยากแบ่งเรื่องดี ๆ บ้างไหม")}{" "}
          <Link
            to="/garden"
            className="inline-flex min-h-11 items-center font-semibold text-leaf underline decoration-apricot decoration-2 underline-offset-6 hover:text-cocoa"
          >
            {t("ไปปลูกในสวนกัน")}
          </Link>
        </p>
      )}

      <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />
    </section>
  );
}

export default ArticleSection;
