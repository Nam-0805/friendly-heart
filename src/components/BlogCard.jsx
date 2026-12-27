import { CalendarDays, Flower2, Heart, UserRound } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "@/auth/AuthContext";
import { usePostLike } from "@/lib/usePostLike";
import { useLanguage } from "@/language/LanguageContext";

function BlogCard({
  id,
  image,
  category,
  title,
  description,
  author,
  date,
  likes,
  onRequireLogin,
  coverColor = "bg-butter/60",
}) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { isLiked, totalLikes, toggle } = usePostLike(id, likes);
  const postUrl = `/post/${id}`; // หน้าอ่านบทความเต็ม

  return (
    // ชี้เมาส์แล้วการ์ดลอยขึ้นเล็กน้อยพร้อมเงานุ่ม ๆ
    <article className="flex w-full max-w-md flex-col overflow-hidden rounded-3xl border border-cocoa/10 bg-white transition duration-300 hover:shadow-[0_10px_30px_rgb(84_102_64/0.18)] motion-safe:hover:-translate-y-1 md:max-w-none">
      {/* ปก: มีรูปโชว์รูป ไม่มีรูปโชว์ดอกไม้บนพื้นพาสเทล (alt ว่าง เพราะชื่อเรื่องอยู่ใต้รูปแล้ว)
          กดรูปไปหน้าอ่านได้ แต่ให้คีย์บอร์ดข้ามไป เพราะชื่อเรื่องเป็นลิงก์เดียวกันอยู่แล้ว */}
      <Link
        to={postUrl}
        tabIndex={-1}
        aria-hidden="true"
        className={`flex h-44 items-center justify-center overflow-hidden ${coverColor}`}
      >
        {image ? (
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <Flower2 className="size-14 text-cocoa-soft" strokeWidth={1.2} aria-hidden="true" />
        )}
      </Link>

      {/* เนื้อหา */}
      <div className="flex flex-1 flex-col p-6">
        {category && (
          <span className="mb-4 self-start rounded-full bg-sage/50 px-3 py-1 text-xs font-semibold">
            {t(category)}
          </span>
        )}
        <h3 className="line-clamp-2 font-hand text-xl font-semibold leading-snug">
          <Link to={postUrl} className="underline-offset-4 hover:underline">
            {title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cocoa-soft">{description}</p>

        <div className="mt-auto flex items-center gap-3 pt-4 text-sm text-cocoa-soft">
          <span className="flex items-center gap-1">
            <UserRound className="size-4" aria-hidden="true" /> {author}
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays className="size-4" aria-hidden="true" /> {date}
          </span>
          <button
            type="button"
            onClick={user ? toggle : onRequireLogin}
            aria-pressed={isLiked}
            aria-label={t("กดหัวใจให้ {title} ตอนนี้มี {totalLikes} ดวง", { title, totalLikes })}
            className={`ml-auto flex min-h-11 items-center gap-1.5 rounded-full px-4 font-semibold text-cocoa transition motion-safe:active:scale-95 ${
              isLiked ? "bg-blush" : "bg-peach hover:bg-blush"
            }`}
          >
            <Heart className={`size-4.5 text-rose ${isLiked ? "fill-heart-fill" : ""}`} aria-hidden="true" />
            {totalLikes}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;