import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { getPosts } from "@/api/posts";
import { useLanguage } from "@/language/LanguageContext";
import { formatDate } from "@/lib/formatDate";
import { localPost } from "@/lib/localPost";
import { useLoad } from "@/lib/useLoad";
import BlogCard from "./BlogCard";
import LoginDialog from "./post/LoginDialog";

const LATEST_THREE = { limit: 3 };

// "บทความแนะนำ": 3 เรื่องล่าสุด เรื่องแรกเป็นการ์ดใหญ่
function FeaturedArticles() {
  const { lang, t } = useLanguage();
  const { data, hasError, reload } = useLoad(getPosts, LATEST_THREE);
  const [isLoginOpen, setIsLoginOpen] = useState(false); // กดหัวใจแต่ยังไม่ได้เข้าสู่ระบบ

  return (
    <section aria-labelledby="featured-title" className="mx-auto max-w-6xl px-6 pt-14 pb-24 md:pt-20">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 id="featured-title" className="font-hand text-3xl font-bold md:text-5xl">
          {t("บทความแนะนำ")}
        </h2>
        <Link
          to="/articles"
          className="flex min-h-11 items-center gap-2 rounded-full bg-sage-light px-5 font-hand text-[17px] font-bold text-leaf transition hover:bg-sage motion-safe:hover:-translate-y-0.5"
        >
          {t("ดูบทความทั้งหมด")} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {hasError && (
        <div role="alert" className="mt-10 text-center text-cocoa-soft">
          <p>{t("โหลดบทความไม่สำเร็จ ลองใหม่อีกครั้งนะ")}</p>
          <button
            type="button"
            onClick={reload}
            className="mt-3 min-h-11 rounded-full bg-sage px-6 text-sm font-semibold text-cocoa hover:bg-sage-dark"
          >
            {t("ลองใหม่")}
          </button>
        </div>
      )}

      {/* จอใหญ่: การ์ดแรกสูงเท่าการ์ดเล็ก 2 ใบรวมกัน / min-h เผื่อที่ไว้ระหว่างรอโหลด */}
      <div className="mt-7 grid min-h-[600px] items-stretch justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-[2fr_1fr]">
        {data?.posts.map((post, index) => {
          const { id, image, category, title, description, author, date, likes } = localPost(post, lang);
          return (
            <BlogCard
              key={id}
              id={id}
              image={image}
              category={category}
              title={title}
              description={description}
              author={author}
              date={formatDate(date, lang)}
              likes={likes}
              isLarge={index === 0}
              onRequireLogin={() => setIsLoginOpen(true)}
            />
          );
        })}
      </div>

      <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />
    </section>
  );
}

export default FeaturedArticles;
