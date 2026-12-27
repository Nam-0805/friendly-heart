import { useRef, useState } from "react";
import { IMAGE_ACCEPT, IMAGE_HINT, openImageFile } from "@/lib/imageFile";
import Avatar from "./Avatar";
import { useLanguage } from "@/language/LanguageContext";

// เลือกรูปโปรไฟล์: แสดงตัวอย่างทันที แต่ยังไม่เปลี่ยนจริงจนกว่าจะกดบันทึก
function AvatarPicker({ value, onChange }) {
  const { t } = useLanguage();
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  async function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = ""; // ล้างค่า ให้เลือกไฟล์เดิมซ้ำได้
    if (!file) return; // กดยกเลิก

    const result = await openImageFile(file);
    setError(result.error ?? "");
    if (result.url) onChange(result.url);
  }

  function handleRemove() {
    setError("");
    onChange(null);
  }

  return (
    <div className="flex flex-col items-center gap-4 pb-3 sm:flex-row sm:gap-6">
      <Avatar src={value} className="size-24" />
      <div className="text-center sm:text-left">
        {/* input ไฟล์แต่งหน้าตายาก จึงซ่อนไว้แล้วให้ปุ่มกดแทน */}
        <input
          ref={inputRef}
          type="file"
          accept={IMAGE_ACCEPT}
          onChange={handleFile}
          aria-label={t("ไฟล์รูปโปรไฟล์")}
          className="hidden"
        />
        <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
          <button
            type="button"
            onClick={() => inputRef.current.click()}
            className="min-h-11 rounded-full border border-sage-dark bg-surface px-5 text-sm font-semibold hover:bg-sage-light"
          >
            {value ? t("เปลี่ยนรูป") : t("อัปโหลดรูป")}
          </button>
          {value && (
            <button
              type="button"
              onClick={handleRemove}
              className="min-h-11 rounded-full px-4 text-sm text-cocoa-soft hover:bg-cocoa/5 hover:text-cocoa"
            >
              {t("เอารูปออก")}
            </button>
          )}
        </div>
        <p className="mt-2 text-sm text-cocoa-soft">{t(IMAGE_HINT)}</p>
        <p role="alert" className="text-sm text-rose">{t(error)}</p>
      </div>
    </div>
  );
}

export default AvatarPicker;
