import { useState } from "react";
import { ArrowRight, Sprout } from "lucide-react";
import { Link } from "react-router";
import { getStories } from "@/api/stories";
import { getFlowerImage, getFlowerName } from "@/data/flowers";
import { useLanguage } from "@/language/LanguageContext";
import Carousel from "./Carousel";

const MAX_STORIES = 6;
const cardStyle =
  "flex h-full min-h-72 rounded-[2rem] shadow-sm transition duration-300 hover:shadow-[0_10px_30px_rgb(84_102_64/0.18)] motion-safe:hover:-translate-y-1";

// "เรื่องดี ๆ ล่าสุดจากสวน" เลื่อนแนวนอนได้ ใบสุดท้ายชวนไปที่สวน
function LatestStories() {
  const { t } = useLanguage();
  const [stories] = useState(() => getStories().slice(0, MAX_STORIES));

  return (
    <section aria-labelledby="stories-title" className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h2 id="stories-title" className="font-hand text-3xl font-bold md:text-5xl">
          {t("เรื่องดี ๆ ล่าสุดจากสวน")}
        </h2>
        <p className="text-cocoa-soft">{t("เลื่อนดูเพลิน ๆ")}</p>
      </div>

      <div className="mt-6">
        <Carousel label={t("เรื่องดี ๆ ล่าสุดจากสวน")}>
          {stories.map((story) => (
            <article key={story.id} className={`${cardStyle} flex-col bg-surface p-6`}>
              <div className="flex items-center gap-3">
                <img src={getFlowerImage(story.flower)} alt="" className="size-12 rounded-full bg-sage-light p-1" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-hand text-lg font-bold">{t(story.author)}</h3>
                  <p className="text-[13px] text-cocoa-soft">
                    {t(getFlowerName(story.flower))} · {t(story.when)}
                  </p>
                </div>
                {story.isSample && (
                  <span className="self-start rounded-full bg-butter/60 px-2.5 py-1 text-xs font-semibold">
                    {t("ตัวอย่าง")}
                  </span>
                )}
              </div>
              <p className="mt-4 line-clamp-4 text-[17px] leading-relaxed break-words">
                {t(story.text) || t("รูปนี้แทนคำพูด")}
              </p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                <span className="rounded-full bg-sage-light px-3 py-1 text-[13px] font-semibold">{t(story.tag)}</span>
                <Link
                  to={`/garden#story-${story.id}`}
                  aria-label={t("อ่านเรื่องของ {author} ในสวน", { author: story.author })}
                  className="flex min-h-11 items-center text-[15px] font-semibold text-leaf underline-offset-4 hover:underline"
                >
                  {t("อ่านในสวน")}
                </Link>
              </div>
            </article>
          ))}

          <Link
            to="/garden"
            className={`${cardStyle} relative isolate flex-col items-center justify-center overflow-hidden bg-surface p-6 text-center`}
          >
            <img
              src="/images/garden/meadow-mobile.webp"
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-10 size-full object-cover object-bottom dim-at-night"
            />
            <span className="flex flex-col items-center rounded-3xl bg-surface/90 px-6 py-5">
              <Sprout className="size-8 text-leaf" aria-hidden="true" />
              <span className="mt-2 font-hand text-2xl font-bold">{t("ไปเดินเล่นในสวน")}</span>
              <span className="mt-1 flex items-center gap-1.5 text-[15px] font-semibold text-leaf">
                {t("ยังมีดอกไม้รออยู่")} <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </Carousel>
      </div>
    </section>
  );
}

export default LatestStories;
