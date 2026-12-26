import { UserRound } from "lucide-react";

// รูปโปรไฟล์วงกลม: มีรูปก็แสดงรูป ไม่มีก็แสดงรูป default (ไอคอนคน)
// ขนาดกำหนดจากข้างนอกผ่าน className เช่น "size-8"
// alt ว่าง เพราะทุกที่ที่ใช้มีชื่อผู้ใช้เขียนอยู่ข้าง ๆ แล้ว
function Avatar({ src, className }) {
  if (src) {
    return <img src={src} alt="" className={`shrink-0 rounded-full object-cover ${className}`} />;
  }
  return (
    <span
      data-default-avatar
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-butter/60 text-cocoa ${className}`}
    >
      <UserRound className="size-1/2" strokeWidth={1.5} />
    </span>
  );
}

export default Avatar;
