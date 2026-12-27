import { X } from "lucide-react";
import { getFlowerImage, getFlowerName } from "@/data/flowers";
import { getFlowerPlace } from "@/lib/gardenField";
import { useLanguage } from "@/language/LanguageContext";

const POPUP_WIDTH = 290;

// ดอกไม้ 1 ดอกในทุ่ง = เรื่อง 1 เรื่อง กดแล้วมีกล่องอ่านย่อขึ้นมา
function FlowerInField({ story, isMine, isOpen, field, onToggle, onRead }) {
  const { t } = useLanguage();
  const { x, y, size, depth, isMainSpot } = getFlowerPlace(story.spot, field.width, field.height);
  const hasNameTag = isMainSpot || isOpen; // ดอกเล็กด้านหลังมีป้ายเฉพาะตอนเปิดอ่าน ป้ายจะได้ไม่ซ้อนกัน
  const stemHeight = size * 0.85;
  const name = isMine ? t("ของคุณ") : t(story.author);

  // จอใหญ่: กล่องลอยเหนือดอก แต่ไม่ให้ล้นขอบจอ / มือถือ: อยู่ด้านล่างของทุ่ง
  const popupLeft = Math.min(field.width - POPUP_WIDTH - 16, Math.max(16, x - POPUP_WIDTH / 2));
  const popupStyle =
    field.width < 768
      ? { left: 16, right: 16, bottom: 24 }
      : { width: POPUP_WIDTH, left: popupLeft, bottom: field.height - y + size + stemHeight + 36 };

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={t(isMine ? "{flower}ของคุณ · {tag}" : "{flower}ของ {author} · {tag}", {
          flower: getFlowerName(story.flower),
          author: story.author,
          tag: story.tag,
        })}
        className={`group absolute min-h-11 w-18 rounded-2xl ${isMine ? "origin-bottom motion-safe:animate-grow" : ""}`}
        style={{
          left: x - 36, // ปุ่มกว้าง 72px (w-18) จึงถอยครึ่งหนึ่งให้ก้านอยู่ตรง x พอดี
          bottom: field.height - y,
          zIndex: Math.round(10 + depth * 80), // ดอกที่อยู่ใกล้บังดอกที่อยู่ไกล
        }}
      >
        {/* ป้ายชื่อ ดอก และก้าน โยกไปด้วยกันโดยหมุนที่โคนต้น
            delay ไม่เท่ากัน แต่ละดอกจะได้ไม่โยกพร้อมกัน */}
        <span
          className="flex origin-bottom flex-col items-center motion-safe:animate-sway"
          style={{ animationDelay: `${(story.spot % 7) * -0.7}s` }}
        >
          {hasNameTag && (
            <span
              className={`mb-1 h-6.5 max-w-24 truncate rounded-full px-2.5 text-[13px] leading-6.5 font-semibold shadow-sm ${
                isMine ? "bg-butter" : "bg-surface/90 group-hover:bg-surface"
              }`}
            >
              {name}
            </span>
          )}
          <img
            src={getFlowerImage(story.flower)}
            alt=""
            className="max-w-none drop-shadow-[0_3px_5px_rgb(63_107_56/0.35)] transition duration-300 motion-safe:group-hover:scale-125"
            style={{ width: size, height: size }}
          />
          <span className="w-[3px] rounded-full bg-leaf/80" style={{ height: stemHeight }} />
        </span>
      </button>

      {isOpen && (
        <div
          role="group"
          aria-label={t("เรื่องของ {name}", { name })}
          className="absolute z-[100] rounded-3xl bg-surface p-4 shadow-md"
          style={popupStyle}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-leaf">
              {name} · {t(getFlowerName(story.flower))}
            </p>
            <button
              type="button"
              onClick={onToggle}
              aria-label={t("ปิด")}
              className="-my-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-cocoa/5"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1 line-clamp-4 text-[15px] leading-relaxed break-words">
            {t(story.text) || t("รูปนี้แทนคำพูด")}
          </p>
          <button
            type="button"
            onClick={onRead}
            className="mt-3 min-h-11 rounded-full bg-sage px-5 font-hand font-semibold hover:bg-sage-dark"
          >
            {story.allowTalk ? t("อ่านและคุยด้วย") : t("อ่านและส่งกำลังใจ")}
          </button>
        </div>
      )}
    </>
  );
}

export default FlowerInField;
