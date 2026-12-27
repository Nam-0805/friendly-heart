import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { addStory, deleteStory, getStories } from "@/api/stories";
import { useAuth } from "@/auth/AuthContext";
import ConfirmDialog from "./ConfirmDialog";
import StoryForm from "./StoryForm";
import StoryCard from "./StoryCard";
import CategoryFilter from "./CategoryFilter";
import { storyTags } from "../data/stories";

const PREVIEW_COUNT = 3; // จำนวนเรื่องที่โชว์ก่อนกด "ดูทั้งหมด"

function GoodStoriesSection() {
  const { user } = useAuth();
  const [stories, setStories] = useState(getStories);
  const [selected, setSelected] = useState("ทั้งหมด");
  const [showAll, setShowAll] = useState(false);
  const [storyToDelete, setStoryToDelete] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const filters = ["ทั้งหมด", ...storyTags.map((item) => item.name)];
  const filtered =
    selected === "ทั้งหมด" ? stories : stories.filter((story) => story.tag === selected);
  const shown = showAll ? filtered : filtered.slice(0, PREVIEW_COUNT);

  function handleAddStory(newStory) {
    setStories(addStory(newStory));
    setSelected("ทั้งหมด");
  }

  // เรื่องที่เขียนเอง: คนที่ไม่ได้เข้าสู่ระบบ authorEmail เป็น null (เรื่องตัวอย่างไม่มีค่านี้เลย)
  const isMine = (story) => story.authorEmail === (user?.email ?? null);

  function handleDelete() {
    setStories(deleteStory(storyToDelete.id));
    toast.success("ลบเรื่องแล้ว");
  }

  return (
    <section id="stories" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <h2 className="font-hand text-3xl font-bold md:text-4xl">สวนเรื่องดี ๆ</h2>
      <p className="mt-2 text-sm text-cocoa-soft md:text-base">
        เรื่องเล็ก ๆ ที่ทำให้ใจฟู จากเพื่อน ๆ ในชุมชน
      </p>

      {/* ตัวกรองหมวด (มือถือเป็น Dropdown / จอใหญ่เป็นปุ่ม) */}
      <div className="mt-8">
        <CategoryFilter
          categories={filters}
          selected={selected}
          onSelect={setSelected}
          label="กรองเรื่องตามหมวด"
        />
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
              avatar={story.avatar}
              reactions={story.reactions}
              onDelete={
                isMine(story)
                  ? () => {
                      setStoryToDelete(story);
                      setIsConfirming(true);
                    }
                  : undefined
              }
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

      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="ลบเรื่องนี้ไหม?"
        description="เรื่องของคุณจะหายไปจากสวน"
        confirmLabel="ลบ"
        onConfirm={handleDelete}
        isDanger
      />
    </section>
  );
}

export default GoodStoriesSection;
