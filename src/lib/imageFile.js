const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_MB = 5;

export const IMAGE_ACCEPT = ALLOWED_TYPES.join(",");
export const IMAGE_HINT = `JPG, PNG หรือ WebP ไม่เกิน ${MAX_SIZE_MB} MB`;

// ตรวจไฟล์รูปที่เลือก คืนค่า { url } ถ้าใช้ได้ หรือ { error } ถ้าใช้ไม่ได้
export async function openImageFile(file) {
  if (!ALLOWED_TYPES.includes(file.type)) return { error: "ใช้ได้เฉพาะไฟล์ JPG, PNG หรือ WebP นะ" };
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return { error: `รูปใหญ่เกินไป เลือกรูปที่ไม่เกิน ${MAX_SIZE_MB} MB นะ` };
  }

  // สร้างลิงก์ชั่วคราวไปที่ไฟล์ในเครื่อง รูปไม่ได้ถูกส่งไปไหน
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;
  try {
    await image.decode(); // ลองเปิดรูปดูก่อน เผื่อไฟล์เสีย
    return { url };
  } catch {
    return { error: "เปิดรูปนี้ไม่ได้ ลองเลือกรูปอื่นนะ" };
  }
}
