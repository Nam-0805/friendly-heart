import { useRef, useState } from "react";
import { Flower2 } from "lucide-react";
import { IMAGE_ACCEPT, IMAGE_HINT, openImageFile } from "@/lib/imageFile";
import { useLanguage } from "@/language/LanguageContext";

// เลือกรูปปกบทความ ไม่ใส่ก็ได้ หน้าแรกจะแสดงดอกไม้แทน
function ThumbnailPicker({ value, onChange }) {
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

  return (
    <div>
      <p className="font-semibold">{t("รูปปก")}</p>
      <div className="mt-1.5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="grid aspect-video w-full shrink-0 place-items-center overflow-hidden rounded-2xl bg-butter/60 sm:w-64">
          {value ? (
            <img src={value} alt={t("ตัวอย่างรูปปก")} className="h-full w-full object-cover" />
          ) : (
            <Flower2 className="size-12 text-cocoa-soft" strokeWidth={1.2} aria-hidden="true" />
          )}
        </div>
        <div>
          <input
            ref={inputRef}
            type="file"
            accept={IMAGE_ACCEPT}
            onChange={handleFile}
            aria-label={t("ไฟล์รูปปก")}
            className="hidden"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current.click()}
              className="min-h-11 rounded-full border border-sage-dark bg-surface px-5 text-sm font-semibold hover:bg-sage-light"
            >
              {value ? t("เปลี่ยนรูปปก") : t("อัปโหลดรูปปก")}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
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
    </div>
  );
}

export default ThumbnailPicker;
