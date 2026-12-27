import { useState } from "react";
import { toast } from "sonner";
import { getMyFlower, getSavedIds, setMyFlower, toggleSaved } from "@/api/garden";
import { addComment, addStory, deleteStory, getStories } from "@/api/stories";
import { useAuth } from "@/auth/AuthContext";
import ConfirmDialog from "@/components/ConfirmDialog";
import FlowerPicker from "@/components/garden/FlowerPicker";
import GardenCare from "@/components/garden/GardenCare";
import GardenField from "@/components/garden/GardenField";
import { PillFilter, SignpostFilter } from "@/components/garden/GardenFilter";
import StoryCard from "@/components/garden/StoryCard";
import StoryForm from "@/components/garden/StoryForm";
import { storyTags } from "@/data/stories";
import { usePageTitle } from "@/lib/usePageTitle";
import { useLanguage } from "@/language/LanguageContext";

const ALL = "ทั้งสวน";
const SAVED = "ที่เก็บไว้";
const filterOptions = [ALL, ...storyTags.map((tag) => tag.name), SAVED];

function Garden({ owner, email }) {
  const { t } = useLanguage();
  const [stories, setStories] = useState(getStories);
  const [flowerId, setFlowerId] = useState(() => getMyFlower(owner));
  const [savedIds, setSavedIds] = useState(() => getSavedIds(owner));
  const [reactions, setReactions] = useState({}); // เช่น { 1: ["กอด"] } = กดกอดเรื่อง id 1
  const [reportedIds, setReportedIds] = useState([]);
  const [selected, setSelected] = useState(ALL);
  const [openId, setOpenId] = useState(null); // ดอกที่เปิดกล่องอ่านอยู่ในทุ่ง
  const [hasNoFlower, setHasNoFlower] = useState(false);
  const [storyToDelete, setStoryToDelete] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);

  // เรื่องที่เขียนเอง: คนที่ไม่ได้เข้าสู่ระบบ authorEmail เป็น null (เรื่องตัวอย่างไม่มีค่านี้เลย)
  const isMine = (story) => story.authorEmail === email;

  const shown = stories.filter((story) => {
    if (selected === ALL) return true;
    if (selected === SAVED) return savedIds.includes(story.id);
    return story.tag === selected;
  });

  function handleSelectFlower(id) {
    setMyFlower(owner, id);
    setFlowerId(id);
  }

  function handleAddStory(newStory) {
    setStories(addStory(newStory));
    setSelected(ALL);
    setHasNoFlower(false);
  }

  function handleReact(id, name) {
    const mine = reactions[id] ?? [];
    const next = mine.includes(name) ? mine.filter((item) => item !== name) : [...mine, name];
    setReactions({ ...reactions, [id]: next });
  }

  function handleReport(id) {
    setReportedIds(
      reportedIds.includes(id) ? reportedIds.filter((item) => item !== id) : [...reportedIds, id]
    );
  }

  function handleDelete() {
    setStories(deleteStory(storyToDelete.id));
    setOpenId(null);
    toast.success(t("ลบเรื่องแล้ว"));
  }

  // เปิดดอกล่าสุดของเราในทุ่ง (เรื่องใหม่อยู่ต้นรายการ จึงเจอเรื่องล่าสุดก่อน)
  function handleFindMine() {
    const mine = stories.find(isMine);
    setOpenId(mine?.id ?? null);
    setHasNoFlower(!mine);
    document.getElementById("field").scrollIntoView();
  }

  // จากดอกในทุ่งไปที่การ์ด: ต้องแสดงทุกเรื่องก่อน แล้วรอให้หน้าจอวาดเสร็จค่อยเลื่อน
  function handleRead(id) {
    setSelected(ALL);
    requestAnimationFrame(() => {
      const card = document.getElementById(`story-${id}`);
      card.scrollIntoView({ block: "center" });
      card.focus({ preventScroll: true });
    });
  }

  const filterProps = { options: filterOptions, selected, onSelect: setSelected };

  return (
    <main>
      <GardenField
        stories={stories}
        isMine={isMine}
        openId={openId}
        onOpen={setOpenId}
        onRead={handleRead}
        onFindMine={handleFindMine}
        hasNoFlower={hasNoFlower}
        plantHref={flowerId ? "#plant" : "#my-flower"}
      />

      <div className="bg-garden">
        {/* จอเล็ก 1 คอลัมน์ / lg มีเสาป้ายไม้ด้านซ้าย / xl มีคำแนะนำด้านขวาด้วย */}
        <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 pt-7 pb-20 md:px-6 md:pt-9 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[200px_minmax(0,1fr)_276px]">
          {/* sticky: ป้ายไม้เลื่อนตามลงมา เปลี่ยนแปลงได้โดยไม่ต้องกลับขึ้นไปข้างบน */}
          <div className="hidden lg:sticky lg:top-22 lg:block">
            <SignpostFilter {...filterProps} />
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <FlowerPicker flowerId={flowerId} onSelect={handleSelectFlower} />
            <StoryForm flowerId={flowerId} onAddStory={handleAddStory} onFindMine={handleFindMine} />
            <div className="lg:hidden">
              <PillFilter {...filterProps} />
            </div>

            <h2 className="sr-only">{t("เรื่องในสวน")}</h2>
            {shown.length === 0 && (
              <p className="rounded-3xl bg-surface p-7 text-center text-cocoa-soft shadow-sm">
                {selected === SAVED
                  ? t("ยังไม่ได้เก็บเรื่องไหนไว้ เจอเรื่องที่ชอบ กด “เก็บไว้” ได้เลย")
                  : t("แปลงนี้ยังว่างอยู่ มาปลูกเรื่องแรกกันไหม")}
              </p>
            )}
            {shown.map((story) => (
              <StoryCard
                key={story.id}
                story={story}
                myReactions={reactions[story.id] ?? []}
                isSaved={savedIds.includes(story.id)}
                isHighlighted={openId === story.id}
                isReported={reportedIds.includes(story.id)}
                onReact={(name) => handleReact(story.id, name)}
                onSave={() => setSavedIds(toggleSaved(owner, story.id))}
                onReport={() => handleReport(story.id)}
                onDelete={
                  isMine(story)
                    ? () => {
                        setStoryToDelete(story);
                        setIsConfirming(true);
                      }
                    : undefined
                }
                onAddComment={(comment) => setStories(addComment(story.id, comment))}
              />
            ))}
          </div>

          <aside
            aria-label={t("การดูแลสวน")}
            className="flex flex-col gap-4 lg:col-start-2 xl:col-start-3 xl:row-start-1"
          >
            <GardenCare />
          </aside>
        </div>
      </div>

      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title={t("ลบเรื่องนี้ไหม?")}
        description={t("ดอกของเรื่องนี้จะหายไปจากทุ่งด้วย")}
        confirmLabel={t("ลบ")}
        onConfirm={handleDelete}
        isDanger
      />
    </main>
  );
}

// หน้าสวนเรื่องดี ๆ
// key ทำให้เริ่มหน้าใหม่เมื่อเปลี่ยนคน (เข้า/ออกจากระบบ) ดอกและเรื่องที่เก็บไว้จึงไม่ปนกัน
function GardenPage() {
  const { t } = useLanguage();
  usePageTitle(t("สวนเรื่องดี ๆ"));
  const { user } = useAuth();
  const owner = user?.email ?? "guest";
  return <Garden key={owner} owner={owner} email={user?.email ?? null} />;
}

export default GardenPage;
