import { useState } from "react";
import { ChevronRight } from "lucide-react";
import BlogCard from "./BlogCard";
import { blogPosts } from "../data/blogPosts";

// สีปกวนไปเรื่อย ๆ: เหลือง ชมพู เขียว ครีม
const coverColors = ["bg-butter/60", "bg-blush", "bg-sage/40", "bg-[#F3E6D6]"];

function ArticleSection() {
  const [selected, setSelected] = useState("ทั้งหมด");

  // ดึงชื่อหมวดจากข้อมูล ไม่ให้ซ้ำ แล้วใส่ "ทั้งหมด" ไว้หน้าสุด
  const categories = ["ทั้งหมด", ...new Set(blogPosts.map((post) => post.category))];

  const shownPosts =
    selected === "ทั้งหมด" ? blogPosts : blogPosts.filter((post) => post.category === selected);

  return (
    <section id="articles" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      {/* หัวข้อ + ลิงก์ดูทั้งหมด */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-hand text-3xl font-bold md:text-4xl">บทความ</h2>
          <p className="mt-2 text-sm text-cocoa-soft md:text-base">มาค่อย ๆ ลองอ่านอย่างช้า ๆ กัน</p>
        </div>
        <a
          href="#articles"
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
        >
          ดูทั้งหมด <ChevronRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      {/* ปุ่มกรองหมวด */}
      <div role="group" aria-label="กรองตามหมวดหมู่" className="mt-8 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = category === selected;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              aria-pressed={isActive}
              className={`min-h-11 rounded-full border px-5 text-sm transition ${
                isActive
                  ? "border-sage-dark bg-sage font-semibold text-cocoa"
                  : "border-cocoa/15 bg-white text-cocoa hover:bg-cocoa/5"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* การ์ด: มือถือ 1 คอลัมน์ (อยู่กึ่งกลาง) / ตั้งแต่ md ขึ้นไป 2 คอลัมน์ */}
      <div className="mt-6 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 md:justify-items-stretch">
        {shownPosts.map((post, index) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
            coverColor={coverColors[index % coverColors.length]}
          />
        ))}
      </div>
    </section>
  );
}

export default ArticleSection;