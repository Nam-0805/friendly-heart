import { ArrowRight, ShoppingBag, Wind } from "lucide-react";
import { Link } from "react-router";
import { getFlowerImage } from "@/data/flowers";
import { useLanguage } from "@/language/LanguageContext";

// สิ่งที่ชวนทำวันนี้: art = ภาพบนการ์ด (มี photo ใช้รูปเต็มความกว้างแทน)
const activities = [
  {
    title: "พักใจ 1 นาที",
    text: "หายใจช้า ๆ ไปกับวงกลม ให้ใจเต้นเบาลงสักนิด",
    label: "เริ่มหายใจ",
    to: "/break",
    color: "from-sage-light",
    art: (
      <span className="grid size-28 place-items-center rounded-full border-2 border-dashed border-sage-dark">
        <span className="grid size-20 place-items-center rounded-full bg-sage text-leaf">
          <Wind className="size-7" />
        </span>
      </span>
    ),
  },
  {
    title: "ปลูกเรื่องดี ๆ",
    text: "เรื่องเล็ก ๆ ที่ทำให้ยิ้มวันนี้ ปลูกเป็นดอกไม้ในสวน",
    label: "ไปปลูกกัน",
    to: "/garden",
    color: "from-blush",
    art: <img src={getFlowerImage("cosmos")} alt="" className="size-24" />,
  },
  {
    title: "อ่านบทความช้า ๆ",
    text: "เรื่องสั้น ๆ อบอุ่น ๆ อ่านตอนจิบอะไรอุ่น ๆ ก็ดี",
    label: "เปิดอ่าน",
    to: "/articles",
    color: "from-surface",
    photo: "/images/posts/letter.jpg",
  },
  {
    title: "ช้อปปิ้งฮีลใจ",
    text: "ของเล็ก ๆ ที่ช่วยให้ใจอุ่นขึ้น",
    label: "แวะดูก่อน",
    to: "/shopping",
    color: "from-butter/50",
    isSoon: true,
    art: (
      <span className="grid size-24 place-items-center rounded-full bg-butter text-leaf">
        <ShoppingBag className="size-10" strokeWidth={1.6} />
      </span>
    ),
  },
];

// "วันนี้อยากทำอะไรดี?" กดได้ทั้งการ์ด
function ActivitySection() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="activity-title" className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <h2 id="activity-title" className="text-center font-hand text-3xl font-bold md:text-5xl">
        {t("วันนี้อยากทำอะไรดี?")}
      </h2>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map(({ title, text, label, to, color, art, photo, isSoon }) => (
          <li key={title}>
            <Link
              to={to}
              className={`relative flex h-full flex-col items-center overflow-hidden rounded-[2rem] bg-linear-to-b ${color} to-surface pb-7 text-center shadow-sm transition duration-300 hover:shadow-[0_10px_30px_rgb(84_102_64/0.18)] motion-safe:hover:-translate-y-1`}
            >
              {isSoon && (
                <span className="absolute top-4 right-4 rounded-full bg-sage px-3 py-1 text-xs font-semibold">
                  {t("เร็ว ๆ นี้")}
                </span>
              )}
              <span aria-hidden="true" className="grid h-44 w-full shrink-0 place-items-center">
                {photo ? <img src={photo} alt="" loading="lazy" className="h-44 w-full object-cover dim-at-night" /> : art}
              </span>
              <span className="mt-4 px-5 font-hand text-2xl font-bold">{t(title)}</span>
              <span className="mt-2 px-6 text-[15px] leading-relaxed text-balance text-cocoa-soft">{t(text)}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-4 font-hand text-[17px] font-bold text-leaf">
                {t(label)} <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ActivitySection;
