import { useState } from "react";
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
    <section id="articles" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="font-hand text-4xl font-bold">บทความ</h2>
      <p className="mt-2 text-cocoa-soft">มาค่อย ๆ ลองอ่านอย่างช้า ๆ กัน</p>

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
                  ? "border-cocoa bg-cocoa text-white"
                  : "border-cocoa/15 bg-white text-cocoa hover:bg-cocoa/5"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* การ์ด */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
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