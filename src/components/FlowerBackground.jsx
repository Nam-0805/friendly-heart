import { useEffect, useRef } from "react";

// ชนิดดอกไม้: สีกลีบ, สีเกสร, จำนวนกลีบ, ความกว้างกลีบ, โอกาสสุ่มได้
const FLOWER_TYPES = [
  { petals: ["#FFD98A", "#FFE2A3", "#FCCB6E"], center: "#B8865E", count: 12, width: 0.42, weight: 34 },
  { petals: ["#F2B8C1", "#E9A0AE"], center: "#FFF3D6", count: 5, width: 0.9, weight: 22 },
  { petals: ["#FFFFFF"], center: "#FFD98A", count: 12, width: 0.34, weight: 22 },
  { petals: ["#C9DDB0", "#B5CF94"], center: "#FFFFFF", count: 6, width: 0.6, weight: 12 },
  { petals: ["#F6C977"], center: "#B8865E", count: 0, width: 0, weight: 10 }, // ดอกกลมเล็ก
];
const TOTAL_WEIGHT = FLOWER_TYPES.reduce((sum, type) => sum + type.weight, 0);
const BG_COLOR = "#FFF6DC";
const BLOOM_TIME = 0.9; // วินาทีที่ดอกแต่ละดอกใช้บาน

const rand = (min, max) => min + Math.random() * (max - min);
const pickFrom = (list) => list[Math.floor(Math.random() * list.length)];

function pickType() {
  let r = Math.random() * TOTAL_WEIGHT;
  for (const type of FLOWER_TYPES) {
    r -= type.weight;
    if (r <= 0) return type;
  }
  return FLOWER_TYPES[0];
}

// บานแบบเด้งนิด ๆ ตอนจบ
function easeOutBack(t) {
  return 1 + 2.6 * Math.pow(t - 1, 3) + 1.6 * Math.pow(t - 1, 2);
}

// สุ่มตำแหน่งดอกไม้ ดอกที่อยู่ใกล้กลางจอจะบานก่อน
function createFlowers(width, height, density, bloomSeconds) {
  const cx = width / 2;
  const cy = height * 0.72;
  const maxR = Math.hypot(width, height) * 0.62;
  const total = Math.min(1400, Math.floor(((width * height) / 1500) * density));
  const baseSize = Math.max(7, Math.min(width, height) / 70);
  const flowers = [];

  for (let i = 0; i < total; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.sqrt(Math.random()) * maxR;
    const type = pickType();
    const size = baseSize * rand(0.6, 1.4) * (type.count === 0 ? 0.45 : 1);

    flowers.push({
      x: cx + Math.cos(angle) * dist,
      y: cy + Math.sin(angle) * dist * 0.8,
      size,
      type,
      color: pickFrom(type.petals),
      rotation: Math.random() * Math.PI * 2,
      swayPhase: Math.random() * Math.PI * 2,
      born: Math.pow(dist / maxR, 1.25) * bloomSeconds + rand(0, 0.5),
      blades: [0, 1, 2].map(() => ({ angle: rand(-0.6, 0.6), length: size * rand(1.4, 2.6) })),
    });
  }
  // วาดดอกด้านบนก่อน ดอกด้านล่างจะทับ ดูมีมิติ
  return flowers.sort((a, b) => a.y - b.y);
}

function drawGrass(ctx, flower, grow) {
  const baseY = flower.y + flower.size * 0.6;
  for (const blade of flower.blades) {
    const len = blade.length * grow;
    ctx.beginPath();
    ctx.moveTo(flower.x, baseY);
    ctx.quadraticCurveTo(
      flower.x + Math.sin(blade.angle) * len * 0.3,
      baseY - len * 0.5,
      flower.x + Math.sin(blade.angle) * len,
      baseY - len * Math.cos(blade.angle)
    );
    ctx.stroke();
  }
}

function drawFlower(ctx, flower, grow, time) {
  const { type } = flower;
  const r = flower.size * grow;
  const sway = Math.sin(time * 1.2 + flower.swayPhase) * 0.06;

  ctx.save();
  ctx.translate(flower.x, flower.y);
  ctx.rotate(flower.rotation + sway);
  ctx.fillStyle = flower.color;

  if (type.count > 0) {
    for (let i = 0; i < type.count; i++) {
      const a = (i / type.count) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.5, r * type.width * 0.5, a, 0, Math.PI * 2);
      ctx.fill();
      // ดอกสีขาวใส่ขอบจาง ๆ ไม่ให้กลืนกับพื้นครีม
      if (flower.color === "#FFFFFF") {
        ctx.strokeStyle = "rgba(184,134,94,.35)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // เกสรตรงกลาง
  ctx.fillStyle = type.center;
  ctx.beginPath();
  ctx.arc(0, 0, r * (type.count > 0 ? 0.24 : 0.45), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawScene(ctx, flowers, width, height, time) {
  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, 0, width, height);

  // ชั้นที่ 1: หญ้า
  ctx.strokeStyle = "rgba(150,185,120,.7)";
  ctx.lineWidth = 1.2;
  ctx.lineCap = "round";
  for (const f of flowers) {
    const grow = Math.min(1, Math.max(0, (time - f.born + 0.3) / BLOOM_TIME));
    if (grow > 0) drawGrass(ctx, f, grow);
  }

  // ชั้นที่ 2: ดอกไม้
  for (const f of flowers) {
    const t = Math.min(1, Math.max(0, (time - f.born) / BLOOM_TIME));
    if (t > 0) drawFlower(ctx, f, easeOutBack(t), time);
  }

  // ไล่สีครีมด้านบน ให้อ่านตัวหนังสือง่าย
  const fade = ctx.createLinearGradient(0, 0, 0, height * 0.6);
  fade.addColorStop(0, "rgba(255,246,220,.92)");
  fade.addColorStop(1, "rgba(255,246,220,0)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, width, height * 0.6);
}

function FlowerBackground({ density = 1, bloomSeconds = 7 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTime = performance.now();
    let flowers = [];
    let width = 0;
    let height = 0;
    let frameId;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flowers = createFlowers(width, height, density, bloomSeconds);
      // คนที่ตั้งค่าลดการเคลื่อนไหว: วาดภาพที่บานเต็มแล้วครั้งเดียว
      if (reduceMotion) drawScene(ctx, flowers, width, height, 999);
    }

    function loop(now) {
      drawScene(ctx, flowers, width, height, (now - startTime) / 1000);
      frameId = requestAnimationFrame(loop);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    if (!reduceMotion) frameId = requestAnimationFrame(loop);

    // เก็บกวาดเมื่อ Component ถูกปิด
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [density, bloomSeconds]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export default FlowerBackground;