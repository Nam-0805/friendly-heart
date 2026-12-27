import { useEffect, useState } from "react";

export const ROUNDS = 4;
const PHASE_TIME = 4; // วินาทีต่อ 1 จังหวะ
const PHASES = ["inhale", "hold", "exhale", "rest"]; // 1 รอบ = เข้า กลั้น ออก พัก
const ROUND_TIME = PHASE_TIME * PHASES.length; // 16 วินาที
const TOTAL_TIME = ROUND_TIME * ROUNDS; // 64 วินาที

// ตัวจับเวลาหายใจแบบกล่อง 4-4-4-4
// เก็บ state แค่ 2 ตัว ที่เหลือ (จังหวะ รอบ เลขนับถอยหลัง) คำนวณจากเวลาที่ผ่านไป
export function useBreathing() {
  const [runId, setRunId] = useState(0); // 0 = ยังไม่เริ่ม / เริ่มใหม่แต่ละครั้งได้เลขใหม่ ตัวจับเวลาจึงเริ่มนับใหม่ตรงวินาที
  const [elapsed, setElapsed] = useState(0); // วินาทีที่ผ่านไป (ติดลบ = กำลังเตรียมตัว)

  const isDone = elapsed >= TOTAL_TIME;
  const isActive = runId > 0 && !isDone;

  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => setElapsed((sec) => sec + 1), 1000);
    return () => clearInterval(timer);
  }, [isActive, runId]);

  const isPreparing = isActive && elapsed < 0;
  const secInRound = elapsed % ROUND_TIME;

  return {
    isActive,
    isDone,
    isPreparing,
    // จังหวะตอนนี้ หรือ null ถ้ายังไม่เริ่ม เตรียมตัว หรือครบแล้ว
    phase: isActive && !isPreparing ? PHASES[Math.floor(secInRound / PHASE_TIME)] : null,
    countdown: PHASE_TIME - (secInRound % PHASE_TIME), // 4 3 2 1
    round: Math.max(1, Math.floor(elapsed / ROUND_TIME) + 1),
    start() {
      setElapsed(0);
      setRunId((id) => id + 1);
    },
    // เริ่มใหม่กลางทาง: ให้เวลา 1 วินาทีวงกลมหดกลับก่อน จะได้ไม่กระโดด
    restart() {
      setElapsed(-1);
      setRunId((id) => id + 1);
    },
    stop() {
      setElapsed(0);
      setRunId(0);
    },
  };
}
