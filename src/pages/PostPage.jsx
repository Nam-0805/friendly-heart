import { useEffect, useState } from "react";
import { ArrowLeft, LoaderCircle, UserRound } from "lucide-react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import { Link, useParams } from "react-router";
import { getPostById } from "@/api/posts";
import CommentForm from "@/components/post/CommentForm";
import LoginDialog from "@/components/post/LoginDialog";
import PostActions from "@/components/post/PostActions";
import { formatDate } from "@/lib/formatDate";
import { localPost } from "@/lib/localPost";
import { usePageTitle } from "@/lib/usePageTitle";
import NotFoundPage from "./NotFoundPage";
import { useLanguage } from "@/language/LanguageContext";

// ปกติ ReactMarkdown ตัดลิงก์แปลก ๆ ทิ้งเพื่อความปลอดภัย เราเปิดเพิ่มแค่ลิงก์โทรออก (tel:) สำหรับสายด่วน
const allowTel = (url) => (url.startsWith("tel:") ? url : defaultUrlTransform(url));

// ลิงก์ในบทความ: ลิงก์ในเว็บเราใช้ Link (ไม่โหลดใหม่ทั้งหน้า) นอกนั้นใช้ <a> ปกติ
function MarkdownLink({ href, children }) {
  return href?.startsWith("/") ? <Link to={href}>{children}</Link> : <a href={href}>{children}</a>;
}

// หน้าอ่านบทความ: /post/:postId
function PostPage() {
  const { lang, t } = useLanguage();
  const { postId } = useParams(); // เช่น /post/3 จะได้ postId = "3"
  const [originalPost, setPost] = useState(null);
  const post = localPost(originalPost, lang);
  const [status, setStatus] = useState("loading"); // loading | success | notFound | error
  const [retryCount, setRetryCount] = useState(0); // เพิ่มเลขนี้ = สั่งให้โหลดใหม่
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPost() {
      setStatus("loading");
      try {
        const data = await getPostById(postId, { signal: controller.signal });
        setPost(data);
        setStatus(data ? "success" : "notFound");
      } catch {
        // ถ้าเรายกเลิก Request เอง ไม่นับว่าเป็น error
        if (!controller.signal.aborted) setStatus("error");
      }
    }

    fetchPost();
    return () => controller.abort();
  }, [postId, retryCount]);

  usePageTitle(post?.title);

  if (status === "notFound") return <NotFoundPage message={t("ไม่มีบทความนี้ในสวนของเรา")} />;

  if (status !== "success") {
    return (
      <main className="grid min-h-[70vh] place-items-center bg-stories px-6 text-center text-cocoa-soft">
        {status === "loading" ? (
          <div role="status" className="flex flex-col items-center gap-3">
            <LoaderCircle className="size-9 text-leaf motion-safe:animate-spin" aria-hidden="true" />
            Loading...
          </div>
        ) : (
          <div role="alert">
            <p>{t("โหลดบทความไม่สำเร็จ ลองใหม่อีกครั้งนะ")}</p>
            <button
              type="button"
              onClick={() => setRetryCount(retryCount + 1)}
              className="mt-3 min-h-11 rounded-full bg-sage px-6 text-sm font-semibold text-cocoa hover:bg-sage-dark"
            >
              {t("ลองใหม่")}
            </button>
          </div>
        )}
      </main>
    );
  }

  const requireLogin = () => setIsLoginOpen(true);

  return (
    <main className="bg-stories">
      <div className="mx-auto max-w-6xl px-6 pt-6 pb-20">
        <Link
          to="/articles"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-leaf underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> {t("บทความทั้งหมด")}
        </Link>

        {/* แอดมินไม่ใส่รูปปกก็ได้ ถ้าไม่มีก็ข้ามไป */}
        {post.image && (
          <img
            src={post.image}
            alt=""
            className="mt-3 h-56 w-full rounded-3xl object-cover dim-at-night sm:h-80 lg:h-[26rem]"
          />
        )}

        {/* ซ้าย: บทความ / ขวา: ผู้เขียน (มือถือ ผู้เขียนอยู่ท้ายสุด) */}
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
          <div className="min-w-0">
            <article>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {post.category && (
                  <span className="rounded-full bg-sage/50 px-3 py-1 text-xs font-semibold">
                    {t(post.category)}
                  </span>
                )}
                <time dateTime={post.date} className="text-cocoa-soft">
                  {formatDate(post.date, lang)}
                </time>
              </div>
              <h1 className="mt-4 font-hand text-3xl leading-snug font-bold md:text-4xl md:leading-snug">
                {post.title}
              </h1>
              <p className="mt-3 mb-10 text-lg leading-relaxed text-cocoa-soft">{post.description}</p>

              {/* content เป็น Markdown: ReactMarkdown แปลงเป็น HTML แล้วแต่งด้วย .markdown ใน index.css */}
              <div className="markdown">
                <ReactMarkdown urlTransform={allowTel} components={{ a: MarkdownLink }}>
                  {post.content}
                </ReactMarkdown>
              </div>
            </article>

            <PostActions postId={post.id} likes={post.likes} onRequireLogin={requireLogin} />
            <CommentForm onRequireLogin={requireLogin} />
          </div>

          <aside className="rounded-3xl bg-surface p-6 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 border-b border-cocoa/10 pb-4">
              <span className="grid size-12 place-items-center rounded-full bg-sage/50">
                <UserRound className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-cocoa-soft">{t("ผู้เขียน")}</p>
                <p className="font-hand text-lg font-semibold">{post.author}</p>
              </div>
            </div>
            {post.author === "Nami" && (
              <p className="mt-4 text-sm leading-relaxed text-cocoa-soft">
                {t("คนทำ Friendly Heart พื้นที่เล็ก ๆ ที่ชวนทุกคนมาค่อย ๆ พักใจ")}
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-cocoa-soft">
              {t("บทความเป็นกำลังใจจากเพื่อนคนหนึ่ง ไม่ได้แทนคำแนะนำจากผู้เชี่ยวชาญนะ")}
            </p>
          </aside>
        </div>
      </div>

      <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />
    </main>
  );
}

export default PostPage;
