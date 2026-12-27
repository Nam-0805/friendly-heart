import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Link, useLocation } from "react-router";
import { getPosts } from "@/api/posts";
import { localPost } from "@/lib/localPost";
import { useLanguage } from "@/language/LanguageContext";

const MAX_RESULTS = 20;
const TYPING_DELAY = 300; // รอให้หยุดพิมพ์ 0.3 วินาทีก่อนค่อยค้นหา จะได้ไม่ส่ง Request ทุกตัวอักษร

// ช่องค้นหาบทความ: พิมพ์แล้วมีรายชื่อบทความขึ้นมาข้างล่าง กดชื่อเพื่อไปหน้าอ่าน
function SearchBox() {
  const { lang, t } = useLanguage();
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);
  const location = useLocation();

  // ค้นหาใหม่ทุกครั้งที่คำค้นเปลี่ยน
  useEffect(() => {
    const text = keyword.trim();
    if (!text) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const data = await getPosts({
          keyword: text,
          limit: MAX_RESULTS,
          signal: controller.signal,
        });
        setResults(data.posts);
        setStatus("success");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }, TYPING_DELAY);

    // พิมพ์ต่อก่อนได้ผล: ยกเลิกการค้นหาคำเก่า ผลเก่าจะได้ไม่มาทับ
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [keyword]);

  // กดไอคอนแว่นขยายบน NavBar (ลิงก์ /articles#search) แล้วพร้อมพิมพ์ได้เลย
  useEffect(() => {
    if (location.hash === "#search") inputRef.current.focus({ preventScroll: true });
  }, [location]);

  function handleChange(event) {
    const value = event.target.value;
    setKeyword(value);
    setIsOpen(true);
    setStatus(value.trim() ? "loading" : "idle");
  }

  // โฟกัสออกไปนอกช่องค้นหาและรายการ (คลิกที่อื่น หรือกด Tab เลยไป) = ปิดรายการ
  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      inputRef.current.focus();
      setIsOpen(false);
    }
  }

  const message = {
    loading: t("กำลังค้นหา..."),
    success: results.length === 0 ? t("ไม่พบบทความ ลองคำอื่นดูนะ") : "",
    error: t("ค้นหาไม่สำเร็จ ลองพิมพ์ใหม่อีกครั้งนะ"),
  }[status];

  return (
    <div
      id="search"
      role="search"
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className="relative w-full scroll-mt-28 md:w-56 lg:w-80"
    >
      <input
        ref={inputRef}
        type="text"
        value={keyword}
        onChange={handleChange}
        onFocus={() => setIsOpen(true)}
        onClick={() => setIsOpen(true)}
        aria-label={t("ค้นหาบทความ")}
        placeholder={t("ค้นหาบทความ")}
        autoComplete="off"
        className="h-12 w-full rounded-full border border-cocoa/15 bg-surface pr-12 pl-5 text-base placeholder:text-cocoa-soft"
      />
      <Search
        className="pointer-events-none absolute top-3.5 right-4 size-5 text-cocoa-soft"
        aria-hidden="true"
      />

      {isOpen && status !== "idle" && (
        // preventDefault: กดเมาส์ในรายการแล้วช่องค้นหาไม่เสียโฟกัส รายการจึงไม่ปิดก่อนลิงก์ทำงาน
        <div
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-cocoa/10 bg-surface p-1.5 shadow-lg"
        >
          {message ? (
            <p role="status" className="px-3 py-2.5 text-sm text-cocoa-soft">
              {message}
            </p>
          ) : (
            <ul aria-label={t("ผลการค้นหา")}>
              {results.map((post) => (
                <li key={post.id}>
                  <Link
                    to={`/post/${post.id}`}
                    className="flex min-h-11 items-center rounded-xl px-3 py-2 text-sm leading-relaxed hover:bg-sage-light focus-visible:bg-sage-light focus-visible:-outline-offset-2"
                  >
                    {localPost(post, lang).title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBox;
