import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "./BlogCard";
import CategoryFilter from "./CategoryFilter";
import { formatDate } from "@/lib/formatDate";

const API_URL = "https://blog-post-project-api.vercel.app/posts";

// Highlight = ดูทุกหมวด ส่วนชื่ออื่นต้องสะกดตรงกับหมวดใน Server
const ALL_CATEGORIES = "Highlight";
const categories = [ALL_CATEGORIES, "Cat", "Inspiration", "General"];

// สีปกวนไปเรื่อย ๆ: เหลือง ชมพู เขียว ครีม
const coverColors = ["bg-butter/60", "bg-blush", "bg-sage/40", "bg-[#F3E6D6]"];

function ArticleSection() {
  const [posts, setPosts] = useState([]);
  const [selected, setSelected] = useState(ALL_CATEGORIES);
  const [hasError, setHasError] = useState(false);

  // ดึงบทความจาก Server ตอนเปิดเว็บ และดึงใหม่ทุกครั้งที่เปลี่ยนหมวด
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const response = await axios.get(API_URL, {
          params: {
            // Highlight ไม่ใช่หมวดจริงใน Server จึงไม่ส่ง category ไป (axios ข้ามค่า undefined ให้เอง)
            category: selected === ALL_CATEGORIES ? undefined : selected,
          },
          signal: controller.signal,
        });
        setPosts(response.data.posts);
        setHasError(false);
      } catch {
        // ถ้าเรายกเลิก Request เอง ไม่นับว่าเป็น error
        if (!controller.signal.aborted) setHasError(true);
      }
    }

    fetchPosts();

    // เปลี่ยนหมวดก่อนโหลดเสร็จ: ยกเลิก Request เก่า ข้อมูลหมวดเก่าจะได้ไม่มาทับ
    return () => controller.abort();
  }, [selected]);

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
          onSelect={setSelected}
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

      {hasError && (
        <p role="alert" className="mt-8 text-center text-cocoa-soft">
          โหลดบทความไม่สำเร็จ ลองใหม่อีกครั้งนะ
        </p>
      )}
    </section>
  );
}

export default ArticleSection;
