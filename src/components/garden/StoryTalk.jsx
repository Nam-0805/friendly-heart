import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { useAuth } from "@/auth/AuthContext";
import CareNotice from "@/components/CareNotice";
import { checkText } from "@/lib/checkText";
import { useLanguage } from "@/language/LanguageContext";

// ประโยคช่วยเริ่ม สำหรับคนที่ไม่รู้จะพิมพ์อะไร (ขึ้นเมื่อแตะช่องพิมพ์)
const STARTERS = ["ยินดีด้วยนะ", "อ่านแล้วยิ้มเลย", "เล่าต่ออีกได้ไหม"];

// ใบไม้ที่ต่อข้อความเข้ากับก้านดอก
function LeafJoint() {
  return (
    <svg
      viewBox="0 0 40 26"
      aria-hidden="true"
      className="absolute top-2 -left-8 w-9 md:-left-11 md:w-11"
    >
      <path d="M0 14C10 14 12 14 16 13" className="fill-none stroke-stem" strokeWidth="3.5" />
      <path d="M14 13C20 2 32 3 39 11 32 22 20 23 14 13z" className="fill-sage-dark" />
    </svg>
  );
}

// ส่วนคุยกันใต้เรื่อง
function StoryTalk({ story, onAddComment }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [notice, setNotice] = useState(null); // ผลตรวจข้อความ: "crisis" / "harsh" / null

  function handleChange(newText) {
    setText(newText);
    setNotice(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    const problem = checkText(text);
    setNotice(problem);
    if (!problem) send();
  }

  function send() {
    onAddComment({ id: Date.now(), author: user?.name ?? "คุณ", text: text.trim(), isNew: true });
    handleChange("");
    setIsOpen(false);
  }

  return (
    <>
      {story.comments.length > 0 && (
        <ul className="flex flex-col gap-3" aria-label={t("ข้อความจากเพื่อน")}>
          {story.comments.map((comment) => (
            <li key={comment.id} className="relative rounded-2xl bg-dew px-3.5 py-2.5">
              <LeafJoint />
              <p className="text-sm font-semibold">
                {t(comment.author)}
                {comment.isNew && (
                  <span className="ml-2 rounded-full bg-butter/60 px-2 py-0.5 text-xs">{t("เห็นเฉพาะคุณ")}</span>
                )}
              </p>
              <p className="text-[15px] leading-relaxed break-words">{t(comment.text)}</p>
            </li>
          ))}
        </ul>
      )}

      {story.allowTalk ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
          {isOpen && (
            <div role="group" aria-label={t("ประโยคช่วยเริ่ม")} className="flex flex-wrap gap-2">
              {STARTERS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => handleChange(t(starter))}
                  className="min-h-11 rounded-full border border-dashed border-sage-dark bg-surface px-3.5 text-sm hover:bg-sage-light"
                >
                  {t(starter)}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-center gap-2">
            <MessageCircle className="size-4.5 shrink-0 text-cocoa-soft max-sm:hidden" aria-hidden="true" />
            <input
              type="text"
              aria-label={t("คุยกับ {author}", { author: story.author })}
              value={text}
              onFocus={() => setIsOpen(true)}
              onChange={(event) => handleChange(event.target.value)}
              maxLength={200}
              placeholder={t("คุยกับเพื่อนใจดี ๆ")}
              className="min-h-11 min-w-0 flex-1 rounded-full border border-cocoa/15 bg-surface px-4 placeholder:text-cocoa-soft focus:border-sage-dark"
            />
            <button
              type="submit"
              aria-label={t("ส่งข้อความ")}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-sage transition hover:bg-sage-dark motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
            >
              <Send className="size-4.5" aria-hidden="true" />
            </button>
          </div>
          <CareNotice type={notice} onContinue={send} continueLabel={t("ยังอยากส่งข้อความนี้")} />
        </form>
      ) : (
        <p className="text-sm text-cocoa-soft">{t("เจ้าของเรื่องขอรับแค่กำลังใจ กดกอดให้กันได้นะ")}</p>
      )}
    </>
  );
}

export default StoryTalk;
