import { useEffect, useRef } from "react";
import { flowers, getFlowerImage } from "@/data/flowers";
import { getSimPlace } from "@/lib/gardenField";

const MAX_FLOWERS = 1000;
const SPRITE_SIZE = 96;

// โหลดรูปดอกไม้ทุกแบบ แล้ววาดเก็บไว้บน canvas เล็ก ๆ (วาดซ้ำ 1,000 ครั้งได้เร็วกว่าใช้ svg ตรง ๆ)
function loadSprites() {
  return Promise.all(
    flowers.map(async (flower) => {
      const image = new Image();
      image.src = getFlowerImage(flower.id);
      await image.decode();
      const sprite = document.createElement("canvas");
      sprite.width = SPRITE_SIZE;
      sprite.height = SPRITE_SIZE;
      sprite.getContext("2d").drawImage(image, 0, 0, SPRITE_SIZE, SPRITE_SIZE);
      return sprite;
    })
  );
}

// มุมเอียงของดอก ณ เวลา time (มิลลิวินาที): โยกเบา ๆ ตลอด + ลมพัดเป็นระลอกจากซ้ายไปขวา
function getLean(time, x) {
  const sway = Math.sin(time / 900 + x) * 0.05;
  const gust = Math.max(0, Math.sin(time / 2200 - x * 0.0045)) ** 3 * 0.2;
  return sway + gust;
}

// ดอกไม้จำลองในทุ่ง วาดด้วย <canvas> เพราะ 1,000 ดอกเป็น Element แยกกันจะทำให้หน้าเว็บหน่วง
function FlowerSimulation({ count, width, height }) {
  const canvasRef = useRef(null);
  const grownRef = useRef(new Array(MAX_FLOWERS).fill(0)); // ดอกแต่ละดอกโตแค่ไหนแล้ว 0-1

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const grown = grownRef.current;
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // จอความละเอียดสูง (เช่น มือถือ) ต้องใช้ canvas ใหญ่ขึ้น ภาพจะได้ไม่เบลอ
    const ratio = Math.min(2, window.devicePixelRatio);
    canvas.width = width * ratio;
    canvas.height = height * ratio;

    // วาดดอกไกลก่อน ดอกใกล้จะได้บังดอกไกล
    const plants = Array.from({ length: MAX_FLOWERS }, (_, order) => ({
      order,
      ...getSimPlace(order, width, height),
    })).sort((a, b) => a.y - b.y);

    let sprites = [];
    let frameId;
    let startTime;

    function draw(time) {
      startTime ??= time;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      let isAnyVisible = false;
      for (const { order, kind, x, y, size } of plants) {
        const target = order < count ? 1 : 0;
        const isWaiting = time - startTime < (order % 60) * 9; // ทยอยขึ้น ไม่ขึ้นพร้อมกันหมด
        if (isStill) grown[order] = target;
        else if (!isWaiting && grown[order] < target) grown[order] = Math.min(1, grown[order] + 0.05);
        else if (!isWaiting && grown[order] > target) grown[order] = Math.max(0, grown[order] - 0.05);
        if (grown[order] === 0) continue;
        isAnyVisible = true;

        // ย้ายจุดหมุนไปที่โคนต้น แล้ววาดก้านกับดอกขึ้นไปด้านบน
        const scale = grown[order];
        const lean = isStill ? 0 : getLean(time, x);
        context.setTransform(ratio * scale, 0, 0, ratio * scale, x * ratio, y * ratio);
        context.rotate(lean);
        context.fillStyle = "#5d8a4e";
        context.fillRect(-size * 0.04, -size, size * 0.08, size);
        context.drawImage(sprites[Math.floor(kind * sprites.length)], -size / 2, -size * 1.75, size, size);
      }

      // หยุดวาดเมื่อไม่มีดอกเหลือ หรือผู้ใช้ตั้งเครื่องให้ลดการเคลื่อนไหว
      if (!isStill && (isAnyVisible || count > 0)) frameId = requestAnimationFrame(draw);
    }

    // วาดเฉพาะตอนทุ่งอยู่บนจอ เลื่อนลงไปอ่านเรื่องแล้วเครื่องไม่ต้องทำงานเปล่า ๆ
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId);
      if (entry.isIntersecting) frameId = requestAnimationFrame(draw);
    });

    let isCancelled = false;
    if (count > 0 || grown.some((value) => value > 0)) {
      loadSprites().then((result) => {
        if (isCancelled) return;
        sprites = result;
        observer.observe(canvas);
      });
    }

    return () => {
      isCancelled = true;
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [count, width, height]);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
  );
}

export default FlowerSimulation;
