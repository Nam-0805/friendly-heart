import { useState } from "react";
import { ImagePlus, Sprout } from "lucide-react";
import { useAuth } from "@/auth/AuthContext";
import CareNotice from "@/components/CareNotice";
import { ANONYMOUS_FLOWER, getFlowerImage, getFlowerName } from "@/data/flowers";
import { storyTags } from "@/data/stories";
import { checkText } from "@/lib/checkText";
import { IMAGE_ACCEPT, openImageFile } from "@/lib/imageFile";
import { useLanguage } from "@/language/LanguageContext";

const MAX_LENGTH = 500;

// ฟอร์มปลูกเรื่องดี ๆ: ส่งเรื่องใหม่กลับไปให้ Component แม่ผ่าน onAddStory
function StoryForm({ flowerId, onAddStory, onFindMine }) {
  const { t } = useLanguage();
  const { user } = useAuth(); // เข้าสู่ระบบอยู่จะใช้ชื่อของสมาชิก ไม่ได้เข้าก็เขียนได้
  const [text, setText] = useState("");
  const [tag, setTag] = useState(storyTags[0].name);
  const [image, setImage] = useState(null);
  const [imageAlt, setImageAlt] = useState("");
  const [imageError, setImageError] = useState("");
  const [guestName, setGuestName] = useState(""); // เฉพาะคนที่ไม่ได้เข้าสู่ระบบ
  const [anonymous, setAnonymous] = useState(false);
  const [allowTalk, setAllowTalk] = useState(true);
  const [notice, setNotice] = useState(null); // ผลตรวจข้อความ: "crisis" / "harsh" / null
  const [isPlanted, setIsPlanted] = useState(false);

  // ไม่ระบุชื่อใช้ดอกแดนดิไลออนอยู่แล้ว จึงไม่ต้องเลือกดอกก่อน
  const needsFlower = !flowerId && !anonymous;
  const myFlower = anonymous ? ANONYMOUS_FLOWER.id : flowerId;
  const canSubmit = (text.trim().length > 0 || image) && !needsFlower;

  // แก้อะไรในฟอร์มแล้ว ปิดข้อความเดิม ค่อยตรวจใหม่ตอนกดปลูก
  function clearMessages() {
    setNotice(null);
    setIsPlanted(false);
  }

  async function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = ""; // เลือกรูปเดิมซ้ำได้
    if (!file) return;
    const result = await openImageFile(file);
    setImageError(result.error ?? "");
    if (result.url) {
      setImage(result.url);
      clearMessages();
    }
  }

  function removeImage() {
    setImage(null);
    setImageAlt("");
  }

  function handleSubmit(event) {
    event.preventDefault(); // ไม่ให้หน้าเว็บรีเฟรช
    if (!canSubmit) return;

    // ข้อความที่ส่อว่าไม่ไหว หรืออาจทำร้ายใจคนอื่น: ขึ้นกล่องก่อน ยังไม่ลงสวน
    const problem = checkText(`${text} ${imageAlt} ${guestName}`);
    setNotice(problem);
    if (!problem) plant();
  }

  function plant() {
    onAddStory({
      id: Date.now(),
      flower: myFlower,
      tag,
      author: anonymous ? "ไม่ระบุชื่อ" : (user?.name ?? (guestName.trim() || "คุณ")),
      authorEmail: user?.email ?? null, // ไว้เช็กว่าเรื่องนี้เป็นของใคร ไม่แสดงบนหน้าเว็บ
      when: "เมื่อกี้",
      text: text.trim(),
      image,
      imageAlt: imageAlt.trim() || "รูปจากเจ้าของเรื่อง",
      allowTalk,
    });
    setText(""); // ล้างฟอร์มหลังส่ง
    removeImage();
    setNotice(null);
    setIsPlanted(true);
  }

  return (
    <form
      id="plant"
      onSubmit={handleSubmit}
      className="flex scroll-mt-20 flex-col gap-4 rounded-[2rem] bg-surface p-5 shadow-md shadow-leaf/10 md:p-6"
    >
      <div className="flex items-center gap-3">
        {/* ดอกของเราลอยขึ้นลงเบา ๆ (ยังไม่เลือกดอก ใช้เดซี่เป็นตัวอย่าง) */}
        <span className="shrink-0 rounded-full bg-sage-light p-1.5 motion-safe:animate-floaty">
          <img src={getFlowerImage(myFlower ?? "daisy")} alt="" className="size-11" />
        </span>
        <div className="min-w-0">
          <label htmlFor="story-text" className="font-hand text-xl leading-snug font-bold">
            {t("วันนี้มีอะไรทำให้ยิ้มได้บ้าง?")}
          </label>
          <p className="text-sm text-cocoa-soft">
            {myFlower && t("ปลูกเป็นดอก{flower}ของคุณ", { flower: getFlowerName(myFlower) })}{" "}
            {t("เรื่องเล็กแค่ไหนก็มีค่า")}
          </p>
        </div>
      </div>

      <div className="relative">
        <textarea
          id="story-text"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            clearMessages();
          }}
          maxLength={MAX_LENGTH}
          rows={4}
          placeholder={t("เล่าให้สวนฟังหน่อย… เช่น เช้านี้เห็นเมฆรูปกระต่ายน้อย")}
          className="block w-full resize-none rounded-3xl border-2 border-cocoa/10 bg-peach/60 px-4 pt-3.5 pb-9 leading-relaxed transition placeholder:text-cocoa-soft focus:border-apricot focus:bg-surface"
        />
        <span className="absolute right-4 bottom-3 text-xs font-semibold text-cocoa-soft">
          {text.length}/{MAX_LENGTH}
        </span>
      </div>

      {image && (
        <div className="flex flex-col gap-3">
          <div className="relative">
            <img src={image} alt={t("รูปที่เลือก")} className="max-h-75 w-full rounded-2xl object-cover" />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2.5 right-2.5 min-h-11 rounded-full border border-sage-dark bg-surface px-4 text-sm font-semibold hover:bg-sage-light"
            >
              {t("เอารูปออก")}
            </button>
          </div>
          <div className="text-sm">
            <label htmlFor="story-image-alt" className="font-semibold">
              {t("ในรูปมีอะไร (ไม่ใส่ก็ได้)")}
            </label>
            <p id="story-image-alt-hint" className="mt-0.5 text-cocoa-soft">
              {t("ช่วยให้คนตาบอดที่ใช้โปรแกรมอ่านหน้าจอรู้ว่าในรูปมีอะไร")}
            </p>
          </div>
          <input
            id="story-image-alt"
            aria-describedby="story-image-alt-hint"
            type="text"
            value={imageAlt}
            onChange={(event) => {
              setImageAlt(event.target.value);
              clearMessages();
            }}
            maxLength={120}
            placeholder={t("เช่น เมฆสีขาวรูปกระต่าย")}
            className="-mt-1 min-h-12 w-full rounded-2xl border border-cocoa/15 bg-surface px-4 placeholder:text-cocoa-soft focus:border-sage-dark"
          />
        </div>
      )}
      {imageError && (
        <p role="alert" className="text-sm text-rose">
          {t(imageError)}
        </p>
      )}

      {/* เลือกหมวด */}
      <div role="group" aria-label={t("เรื่องนี้เป็นเรื่องแบบไหน")} className="flex flex-wrap gap-2">
        {storyTags.map((item) => {
          const isActive = item.name === tag;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setTag(item.name)}
              aria-pressed={isActive}
              className={`min-h-11 rounded-full px-4 text-sm font-semibold transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 ${
                isActive ? "bg-apricot shadow-sm" : "bg-peach hover:bg-apricot/40"
              }`}
            >
              {t(item.name)}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px]">
        {!user && (
          <input
            type="text"
            aria-label={t("ชื่อของคุณ (ไม่ใส่ก็ได้)")}
            value={guestName}
            onChange={(event) => {
              setGuestName(event.target.value);
              clearMessages();
            }}
            disabled={anonymous}
            maxLength={30}
            placeholder={t("ชื่อของคุณ (ไม่ใส่ก็ได้)")}
            className="min-h-11 w-full rounded-full border-2 border-cocoa/10 bg-surface px-4 transition placeholder:text-cocoa-soft focus:border-apricot disabled:opacity-50 sm:w-auto sm:min-w-85 sm:flex-1"
          />
        )}
        {/* ช่องเลือกไฟล์จริงซ่อนไว้ แล้วใช้ label เป็นปุ่มแทน (กด Tab ก็ยังใช้ได้) */}
        <span>
          <input
            id="story-image"
            type="file"
            accept={IMAGE_ACCEPT}
            onChange={handleFile}
            className="peer sr-only"
          />
          <label
            htmlFor="story-image"
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-sage-light px-4 font-semibold transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-leaf hover:bg-sage"
          >
            <ImagePlus className="size-4.5" aria-hidden="true" />
            {image ? t("เปลี่ยนรูป") : t("ใส่รูป")}
          </label>
        </span>
        <label className="flex min-h-11 cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(event) => setAnonymous(event.target.checked)}
            className="size-5 accent-leaf"
          />
          {t("ไม่ระบุชื่อ")}
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={allowTalk}
            onChange={(event) => setAllowTalk(event.target.checked)}
            className="size-5 accent-leaf"
          />
          {t("ให้เพื่อนมาคุยได้")}
        </label>
      </div>
      {anonymous && (
        <p className="-mt-2 text-sm text-cocoa-soft">
          {t("เรื่องนี้จะเป็นดอก{flower}เหมือนกันทุกคน จะได้ไม่มีใครเดาออก", {
            flower: ANONYMOUS_FLOWER.name,
          })}
        </p>
      )}

      <CareNotice type={notice} onContinue={plant} continueLabel={t("ยังอยากปลูกเรื่องนี้")} />
      {/* empty:-mt-4 = ตอนไม่มีข้อความ ไม่ให้เหลือช่องว่างเกิน */}
      <div role="status" className="empty:-mt-4">
        {isPlanted && (
          <div className="rounded-2xl bg-sage-light/60 px-4 py-3 text-[15px] text-leaf">
            <p>{t("ปลูกแล้ว มีดอกใหม่ขึ้นในทุ่งอีกหนึ่งดอก")}</p>
            <button
              type="button"
              onClick={onFindMine}
              className="min-h-11 font-semibold underline underline-offset-4 hover:text-cocoa"
            >
              {t("ดูดอกของฉันในทุ่ง")}
            </button>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-sage font-hand text-lg font-semibold transition enabled:shadow-md enabled:shadow-leaf/15 enabled:hover:bg-sage-dark disabled:cursor-not-allowed disabled:bg-cocoa/10 disabled:text-cocoa-soft motion-safe:enabled:hover:-translate-y-0.5 motion-safe:enabled:active:scale-[0.98]"
      >
        <Sprout className="size-5.5" aria-hidden="true" />
        {t("ปลูกลงสวน")}
      </button>
      {needsFlower && (
        <p className="text-center text-sm font-medium">{t("เลือกดอกไม้ก่อน แล้วค่อยปลูกนะ")}</p>
      )}
      <p className="text-center text-xs text-cocoa-soft">
        {t("ตอนนี้มีแค่คุณที่เห็นเรื่องที่ปลูก และจะหายไปเมื่อรีเฟรชหน้าเว็บ")}
      </p>
    </form>
  );
}

export default StoryForm;
