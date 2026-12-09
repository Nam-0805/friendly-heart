import { useState } from "react";
import { ChevronRight } from "lucide-react";
import StoryForm from "./StoryForm";
import StoryCard from "./StoryCard";
import { initialStories, storyTags } from "../data/stories";

const PREVIEW_COUNT = 3; // จำนวนเรื่องที่โชว์ก่อนกด "ดูทั้งหมด"

function GoodStoriesSection() {
  const [stories, setStories] = useState(initialStories);
  const [selected, setSelected] = useState("ทั้งหมด");
  const [showAll, setShowAll] = useState(false);

  const filters = ["ทั้งหมด", ...storyTags.map((item) => item.name)];
  const filtered =
    selected === "ทั้งหมด" ? stories : stories.filter((story) => story.tag === selected);
  const shown = showAll ? filtered : filtered.slice(0, PREVIEW_COUNT);

  // เรื่องใหม่ไปอยู่บนสุด (สร้าง array ใหม่ ไม่แก้ของเดิม)
  function handleAddStory(newStory) {
    setStories([newStory, ...stories]);
    setSelected("ทั้งหมด");
  }

  return (
    <section id="stories" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <h2 className="font-hand text-3xl font-bold md:text-4xl">สวนเรื่องดี ๆ</h2>
      <p className="mt-2 text-sm text-cocoa-soft md:text-base">
        เรื่องเล็ก ๆ ที่ทำให้ใจฟู จากเพื่อน ๆ ในชุมชน
      </p>

      {/* ปุ่มกรองหมวด */}
      <div role="group" aria-label="กรองเรื่องตามหมวด" className="mt-8 flex flex-wrap gap-2">
        {filters.map((name) => {
          const isActive = name === selected;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setSelected(name)}
              aria-pressed={isActive}
              className={`min-h-11 rounded-full border px-5 text-sm transition ${
                isActive
                  ? "border-sage-dark bg-sage font-semibold"
                  : "border-cocoa/15 bg-white hover:bg-cocoa/5"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      {/* ซ้าย: ฟอร์ม / ขวา: รายการเรื่อง */}
      <div className="mt-6 grid items-start gap-6 md:grid-cols-[2fr_3fr]">
        <StoryForm onAddStory={handleAddStory} />

        <div className="flex flex-col gap-4">
          {shown.length === 0 && (
            <p className="rounded-3xl bg-white/70 p-6 text-center text-cocoa-soft">
              ยังไม่มีเรื่องในหมวดนี้ มาเป็นคนแรกไหม
            </p>
          )}
          {shown.map((story) => (
            <StoryCard
              key={story.id}
              tag={story.tag}
              author={story.author}
              text={story.text}
              reactions={story.reactions}
            />
          ))}
        </div>
      </div>

      {filtered.length > PREVIEW_COUNT && (
        <div className="mt-6 text-right">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-leaf underline underline-offset-4 hover:text-cocoa"
          >
            {showAll ? "ย่อลง" : "ดูเรื่องดี ๆ ทั้งหมด"}
            <ChevronRight
              className={`size-4 transition ${showAll ? "-rotate-90" : ""}`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </section>
  );
}

export default GoodStoriesSection;
