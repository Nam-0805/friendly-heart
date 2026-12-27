import { useEffect, useState } from "react";

// บอกว่าตอนนี้เลื่อนถึง section ไหน (คืน id หรือ null ถ้าไม่ได้อยู่ใน section ที่ให้มา)
// ids ต้องเป็นรายการเดิมทุกครั้ง (ประกาศไว้นอก Component) ไม่งั้นจะเริ่มเฝ้าดูใหม่เรื่อย ๆ
export function useActiveSection(ids, isEnabled) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (!isEnabled) return;
    // rootMargin ทำให้เหลือแค่ "เส้น" เดียวที่ความสูง 40% ของจอ section ไหนทับเส้นนี้อยู่ = กำลังดูส่วนนั้น
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setActiveId(id);
          else setActiveId((current) => (current === id ? null : current));
        }
      },
      { rootMargin: "-40% 0px -60% 0px" }
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids, isEnabled]);

  return isEnabled ? activeId : null;
}
