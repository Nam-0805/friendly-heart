import { useState } from "react";
import { useAuth } from "@/auth/AuthContext";
import CareNotice from "@/components/CareNotice";
import Avatar from "@/components/member/Avatar";
import { checkText } from "@/lib/checkText";
import { useLanguage } from "@/language/LanguageContext";

// ช่องแสดงความคิดเห็น
// ยังไม่เข้าสู่ระบบ: พิมพ์ไม่ได้ (readOnly) และแจ้งตั้งแต่แตะช่อง ไม่ใช่ปล่อยให้พิมพ์จนเสร็จก่อน
// เข้าสู่ระบบแล้ว: พิมพ์และส่งได้ แต่ยังเก็บไว้แค่ในหน้านี้ เพราะยังไม่มี Backend
function CommentForm({ onRequireLogin }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);
  const [notice, setNotice] = useState(null); // ผลตรวจข้อความ: "crisis" / "harsh" / null

  function handleSubmit(event) {
    event.preventDefault(); // ไม่ให้หน้าเว็บรีโหลด
    if (!user) return onRequireLogin();
    if (!text.trim()) return;

    // ข้อความที่ส่อว่าไม่ไหว หรืออาจทำร้ายใจคนอื่น: ขึ้นกล่องก่อน ยังไม่ส่ง
    const problem = checkText(text);
    setNotice(problem);
    if (!problem) sendComment();
  }

  function sendComment() {
    setComments([{ id: Date.now(), name: user.name, avatar: user.avatar, text: text.trim() }, ...comments]);
    setText("");
    setNotice(null);
  }

  function handleKeyDown(event) {
    if (user) return;
    // เริ่มพิมพ์ด้วยคีย์บอร์ด (ตัวอักษรหรือ Enter) ก็แจ้งเหมือนกัน ส่วน Tab ใช้เลื่อนไปต่อได้ปกติ
    const isTyping = event.key.length === 1 && !event.ctrlKey && !event.metaKey;
    if (isTyping || event.key === "Enter") {
      event.preventDefault();
      onRequireLogin();
    }
  }

  return (
    <section className="mt-10">
      <form onSubmit={handleSubmit}>
        <label htmlFor="comment" className="font-hand text-xl font-semibold">
          {t("ความคิดเห็น")}
        </label>
        <textarea
          id="comment"
          rows={4}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setNotice(null); // แก้ข้อความแล้ว ปิดกล่องเดิม ค่อยตรวจใหม่ตอนกดส่ง
          }}
          readOnly={!user}
          onClick={user ? undefined : onRequireLogin}
          onKeyDown={handleKeyDown}
          placeholder={t("อ่านแล้วรู้สึกยังไงบ้าง")}
          className="mt-3 block w-full resize-none rounded-2xl border border-cocoa/15 bg-surface p-4 placeholder:text-cocoa-soft"
        />
        {notice && (
          <div className="mt-3">
            <CareNotice type={notice} onContinue={sendComment} continueLabel={t("ส่งความคิดเห็นนี้ต่อ")} />
          </div>
        )}
        <div className="mt-3 flex items-center justify-end gap-4">
          {user && (
            <p className="text-sm text-cocoa-soft">{t("ตอนนี้ความคิดเห็นจะอยู่แค่ในหน้านี้ ออกจากหน้าแล้วหายไป")}</p>
          )}
          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-full bg-sage px-8 font-semibold hover:bg-sage-dark"
          >
            {t("ส่ง")}
          </button>
        </div>
      </form>

      {comments.length > 0 && (
        <ul className="mt-6 space-y-3">
          {comments.map((comment) => (
            <li key={comment.id} className="rounded-3xl bg-surface p-5">
              <p className="flex items-center gap-2 font-semibold">
                <Avatar src={comment.avatar} className="size-8" /> {comment.name}
              </p>
              <p className="mt-2 leading-relaxed break-words whitespace-pre-line">{comment.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CommentForm;
