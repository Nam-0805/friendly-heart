import { useState } from "react";
import { useAuth } from "@/auth/AuthContext";
import { storyTags } from "../data/stories";

const MAX_LENGTH = 500;

// ฟอร์มเขียนเรื่องดี ๆ: ส่งเรื่องใหม่กลับไปให้ Component แม่ผ่าน prop onAddStory
function StoryForm({ onAddStory }) {
  const { user } = useAuth(); // เข้าสู่ระบบอยู่จะใช้ชื่อและรูปของสมาชิก ไม่ได้เข้าก็เขียนได้
  const [tag, setTag] = useState("ความสุขเล็ก ๆ");
  const [text, setText] = useState("");
  const [anonymous, setAnonymous] = useState(false);

  const canSubmit = text.trim().length > 0;

  function handleSubmit(event) {
    event.preventDefault(); // ไม่ให้หน้าเว็บรีเฟรช
    if (!canSubmit) return;

    onAddStory({
      id: Date.now(),
      tag,
      author: anonymous ? "ไม่ระบุชื่อ" : (user?.name ?? "คุณ"),
      avatar: anonymous ? null : user?.avatar,
      authorEmail: user?.email ?? null, // ไว้เช็กว่าเรื่องนี้เป็นของใคร ไม่แสดงบนหน้าเว็บ
      text: text.trim(),
      reactions: {},
    });
    setText(""); // ล้างช่องพิมพ์หลังส่ง
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white/90 p-6 shadow-sm">
      <h3 className="font-hand text-xl font-bold">วันนี้มีอะไรทำให้ยิ้มได้บ้าง?</h3>

      {/* เลือกหมวด */}
      <div role="group" aria-label="เลือกหมวดของเรื่อง" className="mt-4 flex flex-wrap gap-2">
        {storyTags.map((item) => {
          const isActive = item.name === tag;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setTag(item.name)}
              aria-pressed={isActive}
              className={`min-h-9 rounded-full border px-3 text-sm transition ${
                isActive
                  ? "border-butter bg-butter/60 font-semibold"
                  : "border-cocoa/15 bg-white hover:bg-cocoa/5"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* ช่องพิมพ์ */}
      <label htmlFor="story-text" className="sr-only">
        เรื่องดี ๆ ของคุณ
      </label>
      <textarea
        id="story-text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        maxLength={MAX_LENGTH}
        rows={4}
        placeholder="เช่น เช้านี้เห็นเมฆรูปกระต่ายน้อย"
        className="mt-4 w-full resize-y rounded-2xl border border-cocoa/15 bg-white p-4 placeholder:text-cocoa-soft/70 focus:border-sage-dark"
      />

      <div className="mt-3 flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(event) => setAnonymous(event.target.checked)}
            className="size-4 accent-sage-dark"
          />
          โพสต์แบบไม่ระบุชื่อ
        </label>
        <span className="text-cocoa-soft">
          {text.length}/{MAX_LENGTH}
        </span>
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="mt-4 min-h-12 w-full rounded-full bg-sage font-semibold transition hover:bg-sage-dark disabled:cursor-not-allowed disabled:bg-cocoa/10 disabled:text-cocoa-soft"
      >
        แบ่งปันเรื่องดี ๆ
      </button>

      <p className="mt-3 text-xs text-cocoa-soft">
        ใจดีต่อกัน ไม่ตัดสิน · ตอนนี้มีแค่คุณที่เห็นเรื่องนี้ และจะหายไปเมื่อรีเฟรชหน้าเว็บ
      </p>
    </form>
  );
}

export default StoryForm;
