import { useEffect, useState } from "react";

// โหลดข้อมูลตอนเปิดหน้า: useLoad(ฟังก์ชันโหลด, ค่าที่ส่งให้ฟังก์ชัน)
// data เป็น null = ยังโหลดไม่เสร็จ / เรียก reload() เพื่อโหลดใหม่ (ของเดิมยังแสดงอยู่ระหว่างรอ)
export function useLoad(load, param) {
  const [data, setData] = useState(null);
  const [hasError, setHasError] = useState(false);
  const [loadCount, setLoadCount] = useState(0); // เพิ่มเลขนี้ = สั่งให้โหลดใหม่

  useEffect(() => {
    let isCancelled = false; // ออกจากหน้านี้ไปแล้ว ไม่ต้องสนใจผลลัพธ์

    async function run() {
      setHasError(false);
      try {
        const result = await load(param);
        if (!isCancelled) setData(result);
      } catch {
        if (!isCancelled) setHasError(true);
      }
    }

    run();
    return () => {
      isCancelled = true;
    };
  }, [load, param, loadCount]);

  return { data, hasError, reload: () => setLoadCount((count) => count + 1) };
}
