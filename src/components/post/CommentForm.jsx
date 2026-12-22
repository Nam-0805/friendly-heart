// ช่องแสดงความคิดเห็น ตอนนี้ทุกคนถือว่ายังไม่ได้เข้าสู่ระบบ
// จึงพิมพ์ไม่ได้ (readOnly) และแจ้งให้เข้าสู่ระบบตั้งแต่แตะช่อง ไม่ใช่ปล่อยให้พิมพ์จนเสร็จก่อน
function CommentForm({ onRequireLogin }) {
  function handleSubmit(event) {
    event.preventDefault(); // ไม่ให้หน้าเว็บรีโหลด
    onRequireLogin();
  }

  function handleKeyDown(event) {
    // เริ่มพิมพ์ด้วยคีย์บอร์ด (ตัวอักษรหรือ Enter) ก็แจ้งเหมือนกัน ส่วน Tab ใช้เลื่อนไปต่อได้ปกติ
    const isTyping = event.key.length === 1 && !event.ctrlKey && !event.metaKey;
    if (isTyping || event.key === "Enter") {
      event.preventDefault();
      onRequireLogin();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10">
      <label htmlFor="comment" className="font-hand text-xl font-semibold">
        ความคิดเห็น
      </label>
      <textarea
        id="comment"
        rows={4}
        readOnly
        onClick={onRequireLogin}
        onKeyDown={handleKeyDown}
        placeholder="อ่านแล้วรู้สึกยังไงบ้าง"
        className="mt-3 block w-full resize-none rounded-2xl border border-cocoa/15 bg-white p-4 placeholder:text-cocoa-soft"
      />
      <div className="mt-3 text-right">
        <button
          type="submit"
          className="min-h-11 rounded-full bg-sage px-8 font-semibold hover:bg-sage-dark"
        >
          ส่ง
        </button>
      </div>
    </form>
  );
}

export default CommentForm;
