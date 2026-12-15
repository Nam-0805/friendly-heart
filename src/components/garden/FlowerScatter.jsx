import FlowerHead from "./FlowerHead";
import { FLOWER_TYPES } from "./flowerTypes";

// ดอกไม้โปรยเน้นชมพูกับขาว เหลืองรองลงมา (โอกาสสุ่มได้ เรียงตามลำดับใน FLOWER_TYPES)
const SCATTER_WEIGHTS = [20, 36, 30, 10, 4];
const SCATTER_TOTAL = SCATTER_WEIGHTS.reduce((sum, w) => sum + w, 0);

// สุ่มแบบ "คงที่": seed เดิมได้ค่าเดิมเสมอ ดอกไม้จึงอยู่ที่เดิมทุกครั้งที่เปิดเว็บ
// (ถ้าใช้ Math.random() ดอกจะย้ายที่ทุกครั้งที่ Component วาดใหม่)
function seeded(n) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function pickType(r) {
  let left = r * SCATTER_TOTAL;
  for (let i = 0; i < FLOWER_TYPES.length; i++) {
    left -= SCATTER_WEIGHTS[i];
    if (left <= 0) return FLOWER_TYPES[i];
  }
  return FLOWER_TYPES[0];
}

// ดอกไม้เล็ก ๆ โรยกระจายเต็มพื้นที่ของตัวเอง (ภาพนิ่ง ใช้ตกแต่งอย่างเดียว)
// ขนาดและตำแหน่งของพื้นที่กำหนดผ่าน className เช่น "inset-x-0 bottom-0 h-24"
// count = จำนวนดอก, seed = เลขตั้งต้น (ใช้คนละเลข แต่ละจุดจะได้ลายไม่ซ้ำกัน)
function FlowerScatter({ count, seed, minSize = 13, maxSize = 24, className = "" }) {
  const flowers = Array.from({ length: count }, (_, i) => {
    const n = seed * 1000 + i * 7;
    const type = pickType(seeded(n + 1));
    return {
      left: seeded(n + 2) * 100,
      top: seeded(n + 3) * 100,
      size: minSize + seeded(n + 4) * (maxSize - minSize),
      rotate: seeded(n + 5) * 360,
      type,
      color: type.petals[Math.floor(seeded(n + 6) * type.petals.length)],
    };
  });

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {flowers.map((f, i) => (
        <svg
          key={i}
          viewBox="-11 -11 22 22"
          className="absolute -translate-1/2"
          style={{ left: `${f.left}%`, top: `${f.top}%`, width: f.size, height: f.size }}
        >
          <g transform={`rotate(${f.rotate})`}>
            <FlowerHead type={f.type} color={f.color} />
          </g>
        </svg>
      ))}
    </div>
  );
}

export default FlowerScatter;
