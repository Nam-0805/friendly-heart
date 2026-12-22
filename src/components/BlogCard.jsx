import { useState } from "react";
import { CalendarDays, Flower2, Heart, UserRound } from "lucide-react";

function BlogCard({ image, category, title, description, author, date, coverColor = "bg-butter/60" }) {
  const [saved, setSaved] = useState(false);

  return (
    // ยังไม่มีหน้าอ่านบทความเต็ม จึงยังไม่ทำการ์ดเป็นลิงก์ (กดแล้วจะไม่พาไปไหน)
    <article className="flex w-full max-w-md flex-col overflow-hidden md:max-w-none rounded-3xl border border-cocoa/10 bg-white">
      {/* ปก: มีรูปโชว์รูป ไม่มีรูปโชว์ดอกไม้บนพื้นพาสเทล (alt ว่าง เพราะชื่อเรื่องอยู่ใต้รูปแล้ว) */}
      <div className={`flex h-52 items-center justify-center overflow-hidden md:h-80 ${coverColor}`}>
        {image ? (
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <Flower2 className="size-14 text-cocoa-soft" strokeWidth={1.2} aria-hidden="true" />
        )}
      </div>

      {/* เนื้อหา */}
      <div className="flex flex-1 flex-col p-6">
        <span className="self-start rounded-full bg-sage/50 px-3 py-1 text-xs font-semibold">
          {category}
        </span>
        <h3 className="mt-4 line-clamp-2 font-hand text-xl font-semibold leading-snug">
          {title}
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
            onClick={() => setSaved(!saved)}
            aria-pressed={saved}
            aria-label={saved ? `เลิกบันทึก ${title}` : `บันทึก ${title}`}
            className="-mr-2 ml-auto grid size-11 place-items-center rounded-full hover:bg-cocoa/5"
          >
            <Heart className={`size-5 text-[#D98C9A] ${saved ? "fill-[#F4A9B5]" : "fill-none"}`} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;