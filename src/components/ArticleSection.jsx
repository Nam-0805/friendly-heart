import { useState } from "react";
import BlogCard from "./BlogCard";
import CategoryFilter from "./CategoryFilter";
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