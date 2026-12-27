import { useEffect, useRef, useState } from "react";

const SPACING = 48; // ขยับเมาส์ไปกี่ px ถึงจะร่วง 1 กลีบ
const MAX_PETALS = 16; // มีพร้อมกันไม่เกินนี้ เครื่องจะได้ไม่ช้า
const petalColors = ["bg-heart-fill", "bg-apricot", "bg-butter", "bg-blush"];

// กลีบดอกไม้ร่วงตามเมาส์ วางไว้ในกล่องไหน (กล่องนั้นต้องเป็น relative) ก็ร่วงเฉพาะในกล่องนั้น
// จอสัมผัสและคนที่ตั้งเครื่องให้ลดการเคลื่อนไหวจะไม่มีกลีบ
function PetalTrail() {
  const layerRef = useRef(null);
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const area = layerRef.current.parentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let last = null; // จุดที่กลีบล่าสุดร่วง
    let nextId = 0;

    function handleMove(event) {
      if (event.pointerType !== "mouse" || reduceMotion.matches) return;
      if (last && Math.hypot(event.clientX - last.x, event.clientY - last.y) < SPACING) return;
      last = { x: event.clientX, y: event.clientY };

      const box = area.getBoundingClientRect();
      nextId += 1;
      const petal = {
        id: nextId,
        left: event.clientX - box.left,
        top: event.clientY - box.top,
        size: 9 + Math.random() * 7,
        drift: Math.random() * 70 - 35,
        color: petalColors[nextId % petalColors.length],
      };
      setPetals((old) => [...old.slice(1 - MAX_PETALS), petal]);
    }

    area.addEventListener("pointermove", handleMove);
    return () => area.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {petals.map(({ id, left, top, size, drift, color }) => (
        <span
          key={id}
          onAnimationEnd={() => setPetals((old) => old.filter((petal) => petal.id !== id))}
          className={`absolute animate-petal rounded-[80%_0] ${color}`}
          style={{ left, top, width: size, height: size, "--drift": `${drift}px` }}
        />
      ))}
    </div>
  );
}

export default PetalTrail;
