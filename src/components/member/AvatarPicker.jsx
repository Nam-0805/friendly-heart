import { useRef, useState } from "react";
import Avatar from "./Avatar";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_MB = 5;

// ลองเปิดรูปดูก่อน ถ้าไฟล์เสียจะได้ false
async function canOpenImage(url) {
  const image = new Image();
  image.src = url;
  try {
    await image.decode();
    return true;
  } catch {
    return false;
  }
}

// เลือกรูปโปรไฟล์: แสดงตัวอย่างทันที แต่ยังไม่เปลี่ยนจริงจนกว่าจะกดบันทึก
function AvatarPicker({ value, onChange }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  async function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = ""; // ล้างค่า ให้เลือกไฟล์เดิมซ้ำได้
    if (!file) return; // กดยกเลิก

    if (!ALLOWED_TYPES.includes(file.type)) return setError("ใช้ได้เฉพาะไฟล์ JPG, PNG หรือ WebP นะ");
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      return setError(`รูปใหญ่เกินไป เลือกรูปที่ไม่เกิน ${MAX_SIZE_MB} MB นะ`);
    }

    // สร้างลิงก์ชั่วคราวไปที่ไฟล์ในเครื่อง รูปไม่ได้ถูกส่งไปไหน
    const url = URL.createObjectURL(file);
    if (!(await canOpenImage(url))) return setError("เปิดรูปนี้ไม่ได้ ลองเลือกรูปอื่นนะ");
    setError("");
    onChange(url);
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
          accept={ALLOWED_TYPES.join(",")}
          onChange={handleFile}
          aria-label="ไฟล์รูปโปรไฟล์"
          className="hidden"
        />
        <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
          <button
            type="button"
            onClick={() => inputRef.current.click()}
            className="min-h-11 rounded-full border border-sage-dark bg-white px-5 text-sm font-semibold hover:bg-sage-light"
          >
            {value ? "เปลี่ยนรูป" : "อัปโหลดรูป"}
          </button>
          {value && (
            <button
              type="button"
              onClick={handleRemove}
              className="min-h-11 rounded-full px-4 text-sm text-cocoa-soft hover:bg-cocoa/5 hover:text-cocoa"
            >
              เอารูปออก
            </button>
          )}
        </div>
        <p className="mt-2 text-sm text-cocoa-soft">JPG, PNG หรือ WebP ไม่เกิน {MAX_SIZE_MB} MB</p>
        <p role="alert" className="text-sm text-rose">{error}</p>
      </div>
    </div>
  );
}

export default AvatarPicker;
