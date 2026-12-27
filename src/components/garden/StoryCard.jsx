import { getFlowerImage } from "@/data/flowers";
import { reactionNames } from "@/data/stories";
import StoryTalk from "./StoryTalk";
import { useLanguage } from "@/language/LanguageContext";

const quietButton = "min-h-11 rounded-full px-3 text-sm hover:bg-sage-light";

// การ์ดเรื่อง 1 เรื่อง: ก้านดอกอยู่ด้านซ้าย ดอกอยู่บน ดินอยู่ล่าง ข้อความจากเพื่อนเป็นใบไม้
// onDelete มีเฉพาะเรื่องที่เราเขียนเอง (เรื่องของคนอื่นเป็นปุ่ม "รายงาน")
function StoryCard({
  story,
  myReactions,
  isSaved,
  isHighlighted,
  isReported,
  onReact,
  onSave,
  onReport,
  onDelete,
  onAddComment,
}) {
  const { t } = useLanguage();
  // id กับ tabIndex มีไว้ให้กดจากดอกในทุ่งแล้วเลื่อนมาที่การ์ดนี้
  const cardProps = { id: `story-${story.id}`, tabIndex: -1 };

  if (isReported) {
    return (
      <article {...cardProps} className="rounded-3xl bg-surface p-5 shadow-sm outline-none">
        <p role="status" className="text-[15px] leading-relaxed">
          {t("ขอบคุณที่ช่วยดูแลสวน เราซ่อนเรื่องนี้จากหน้าของคุณให้แล้ว")}
          <br />
          <span className="text-sm text-cocoa-soft">{t("ตอนนี้สวนยังไม่มีคนคอยรับรายงาน จึงยังไม่ได้ส่งต่อให้ใคร")}</span>
        </p>
        <button type="button" onClick={onReport} className={`${quietButton} -ml-3 font-semibold text-leaf`}>
          {t("แสดงเรื่องนี้อีกครั้ง")}
        </button>
      </article>
    );
  }

  return (
    <article
      {...cardProps}
      className={`relative flex scroll-mt-20 flex-col gap-3.5 rounded-3xl bg-surface py-5 pr-4 pb-7 pl-16 shadow-sm outline-none md:py-6 md:pr-6 md:pb-8 md:pl-22 ${
        isHighlighted ? "ring-3 ring-sage-dark" : ""
      }`}
    >
      {/* ก้าน ดิน และดอก */}
      <span
        aria-hidden="true"
        className="absolute top-15 bottom-6 left-[29px] w-1 rounded-full bg-stem md:left-[42px]"
      />
      <svg
        viewBox="0 0 50 16"
        aria-hidden="true"
        className="absolute bottom-3.5 left-1.5 w-[50px] md:left-[19px]"
      >
        <path d="M2 16C6 4 14 1 25 1s19 3 23 15z" className="fill-soil" />
      </svg>
      <img
        src={getFlowerImage(story.flower)}
        alt=""
        className="absolute top-5 left-[7px] size-12 rounded-full bg-sage-light object-contain p-1 md:left-3.5 md:size-15"
      />

      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold break-words">
            {t(story.author)}
            <span className="ml-2 text-[13px] font-normal text-cocoa-soft">{t(story.when)}</span>
          </h3>
          <p className="text-sm font-semibold text-leaf">{t(story.tag)}</p>
        </div>
        {story.isSample && (
          <span className="shrink-0 rounded-full bg-butter/60 px-2.5 py-1 text-xs font-semibold">
            {t("ตัวอย่าง")}
          </span>
        )}
      </div>

      {story.text && (
        <p className="text-[17px] leading-relaxed break-words whitespace-pre-line">{t(story.text)}</p>
      )}
      {story.image && (
        <img
          src={story.image}
          alt={t(story.imageAlt)}
          className="max-h-105 w-full rounded-2xl object-cover dim-at-night"
        />
      )}

      {/* ปุ่มส่งความรู้สึก + เก็บไว้ + รายงาน */}
      <div className="flex flex-wrap items-center gap-2">
        {reactionNames.map((name) => {
          const isPressed = myReactions.includes(name);
          return (
            <button
              key={name}
              type="button"
              onClick={() => onReact(name)}
              aria-pressed={isPressed}
              className={`min-h-11 rounded-full border px-4 text-sm transition ${
                isPressed
                  ? "border-heart bg-blush font-semibold"
                  : "border-cocoa/15 bg-surface hover:bg-cocoa/5"
              }`}
            >
              {t(name)}
            </button>
          );
        })}
        <div className="-ml-3 flex sm:ml-auto">
          <button
            type="button"
            onClick={onSave}
            aria-pressed={isSaved}
            className={`${quietButton} font-semibold text-leaf`}
          >
            {isSaved ? t("เก็บแล้ว") : t("เก็บไว้")}
          </button>
          <button
            type="button"
            onClick={onDelete ?? onReport}
            className={`${quietButton} text-cocoa-soft`}
          >
            {onDelete ? t("ลบ") : t("รายงาน")}
          </button>
        </div>
      </div>

      <StoryTalk story={story} onAddComment={onAddComment} />
    </article>
  );
}

export default StoryCard;
