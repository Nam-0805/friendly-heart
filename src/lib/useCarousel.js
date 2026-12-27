import { useEffect, useRef, useState } from "react";

// ตัวช่วยของแถวเลื่อนแนวนอน ใช้กับการ์ดพักใจและหน้าเลือกดอกไม้
// ผูก trackRef กับ onScroll={checkScroll} ไว้ที่กล่องที่เลื่อนได้
export function useCarousel() {
  const trackRef = useRef(null);
  const [scroll, setScroll] = useState({ left: false, right: false, page: 0 });

  // ความกว้างของ 1 ชิ้น + ช่องว่าง
  function getStep() {
    const [first, second] = trackRef.current.children;
    return second.offsetLeft - first.offsetLeft;
  }

  // ดูว่าอยู่ชิ้นที่เท่าไร และยังเลื่อนไปทางไหนได้อีก
  function checkScroll() {
    if (!trackRef.current) return; // เปลี่ยนหน้าไปแล้ว แต่การเลื่อนครั้งสุดท้ายเพิ่งแจ้งมา
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
    const left = scrollLeft > 8;
    const right = scrollLeft < scrollWidth - clientWidth - 8;
    const page = Math.round(scrollLeft / getStep());
    // ค่าเท่าเดิมให้คืนตัวเดิม React จะได้ไม่วาดใหม่ทุกครั้งที่ขยับ
    setScroll((old) =>
      old.left === left && old.right === right && old.page === page ? old : { left, right, page }
    );
  }

  // เช็คตอนเปิดหน้า และทุกครั้งที่ขนาดจอเปลี่ยน
  useEffect(() => {
    const observer = new ResizeObserver(checkScroll);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- ตั้งตัวเฝ้าดูแค่ครั้งแรก
  }, []);

  // direction: -1 = ซ้าย, 1 = ขวา / เลื่อนทีละ 1 ชิ้น
  function scrollByStep(direction) {
    const track = trackRef.current;
    const step = getStep();
    const end = track.scrollWidth - track.clientWidth;

    let target = track.scrollLeft + direction * step;
    // เหลืออีกไม่ถึงครึ่งชิ้นก็ไปให้สุดเลย จะได้ไม่ต้องกดซ้ำเพื่อขยับนิดเดียว
    if (target < step / 2) target = 0;
    if (target > end - step / 2) target = end;
    track.scrollTo({ left: target });
  }

  return { trackRef, scroll, checkScroll, scrollByStep };
}
