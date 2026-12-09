import { BookHeart, Coffee, Flower2, Clock, Heart, ChevronRight } from "lucide-react";

// ข้อมูลบทความ: การ์ดแต่ละใบต่างกันแค่ตรงนี้
const articles = [
  {
    id: 1,
    title: "วันที่เราใจดีกับตัวเอง",
    category: "รักตัวเอง",
    readTime: 5,
    icon: BookHeart,
    bg: "bg-blush",
  },
  {
    id: 2,
    title: "ไม่เป็นไร ถ้าวันนี้ยังไม่เก่ง",
    category: "เยียวยาหัวใจ",
    readTime: 7,
    icon: Coffee,
    bg: "bg-sage/40",
  },
  {
    id: 3,
    title: "ค่อย ๆ เติบโตในแบบของเรา",
    category: "กำลังใจ",
    readTime: 6,
    icon: Flower2,
    bg: "bg-butter/60",
  },
];

function ArticleSection() {
  return (
    <section id="articles" className="mx-auto max-w-6xl px-6 py-20">
      {/* ส่วนหัว */}
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-hand text-4xl font-bold">บทความ</h2>
          <p className="mt-2 text-cocoa-soft">มาค่อยๆลองอ่านอย่างช้า ๆ กัน</p>
        </div>
        <a
          href="#"
          className="flex shrink-0 items-center gap-1 font-semibold text-sage-dark underline underline-offset-4 hover:text-cocoa"
        >
          ดูทั้งหมด <ChevronRight className="size-4" />
        </a>
      </div>

      {/* การ์ด */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => {
          const Icon = article.icon;
          return (
            <article
              key={article.id}
              className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {/* ภาพประกอบ */}
              <div className={`flex h-44 items-center justify-center ${article.bg}`}>
                <Icon className="size-16 text-cocoa-soft" strokeWidth={1.2} />
              </div>

              {/* เนื้อหา */}
              <div className="p-6">
                <span className="rounded-full bg-sage/50 px-3 py-1 text-xs font-semibold">
                  {article.category}
                </span>
                <h3 className="mt-4 font-hand text-xl font-semibold">{article.title}</h3>
                <div className="mt-4 flex items-center justify-between text-sm text-cocoa-soft">
                  <span className="flex items-center gap-1">
                    <Clock className="size-4" /> อ่าน {article.readTime} นาที
                  </span>
                  <Heart className="size-5 text-rose" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ArticleSection;
