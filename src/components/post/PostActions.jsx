import { Copy, Heart } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { usePostLike } from "@/lib/usePostLike";
import { useLanguage } from "@/language/LanguageContext";

// lucide ไม่มีโลโก้แบรนด์แล้ว จึงเก็บเส้น SVG ไว้เอง
const FacebookIcon = <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />;
const LinkedInIcon = (
  <>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <path d="M2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </>
);
const TwitterIcon = (
  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
);

// แถบใต้บทความ: กดหัวใจ (ต้องเข้าสู่ระบบ) / คัดลอกลิงก์ / แชร์
function PostActions({ postId, likes, onRequireLogin }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { isLiked, totalLikes, toggle } = usePostLike(postId, likes);

  // ลิงก์ของหน้านี้ ไม่เอาส่วน # ต่อท้าย
  const pageUrl = window.location.origin + window.location.pathname;
  const url = encodeURIComponent(pageUrl); // แปลงตัวอักษรพิเศษให้ใส่ใน URL ได้

  const shareLinks = [
    { name: "Facebook", icon: FacebookIcon, href: `https://www.facebook.com/share.php?u=${url}` },
    { name: "LinkedIn", icon: LinkedInIcon, href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { name: "Twitter", icon: TwitterIcon, href: `https://www.twitter.com/share?url=${url}` },
  ];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      toast.success(t("คัดลอกแล้ว!"), { description: t("เก็บลิงก์บทความนี้ไว้ในคลิปบอร์ดแล้ว") });
    } catch {
      // เช่น เบราว์เซอร์ไม่อนุญาต
      toast.error(t("คัดลอกไม่ได้"), { description: t("ลองคัดลอกจากแถบที่อยู่ด้านบนแทนนะ") });
    }
  }

  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-cocoa/5 p-3">
      <button
        type="button"
        onClick={user ? toggle : onRequireLogin}
        aria-pressed={isLiked}
        aria-label={t("กดหัวใจให้บทความนี้ ตอนนี้มี {totalLikes} ดวง", { totalLikes })}
        className="flex min-h-11 items-center gap-2 rounded-full border border-cocoa/15 bg-surface px-6 font-semibold hover:bg-blush"
      >
        <Heart className={`size-5 text-rose ${isLiked ? "fill-heart-fill" : ""}`} aria-hidden="true" />{" "}
        {totalLikes}
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="flex min-h-11 items-center gap-2 rounded-full border border-cocoa/15 bg-surface px-4 text-sm font-semibold hover:bg-sage-light"
        >
          <Copy className="size-4" aria-hidden="true" /> {t("คัดลอกลิงก์")}
        </button>
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={t("แชร์ไปที่ {name} (เปิดแท็บใหม่)", { name: link.name })}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-cocoa/15 bg-surface hover:bg-sage-light"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5 fill-none stroke-current stroke-2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {link.icon}
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}

export default PostActions;
