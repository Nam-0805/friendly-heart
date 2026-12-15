import { useEffect, useState } from "react";

const ROUNDS = 5;
const INHALE = 4; // วินาที
const EXHALE = 4; // วินาที
const ROUND_TIME = INHALE + EXHALE;
const TOTAL_TIME = ROUNDS * ROUND_TIME; // 40 วินาที

function BreathingCard() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // วินาทีที่ผ่านไป

  const isDone = elapsed >= TOTAL_TIME;
  const isActive = running && !isDone;

  // นับเวลาทีละวินาทีเฉพาะตอนกำลังหายใจ
  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => setElapsed((sec) => sec + 1), 1000);
    return () => clearInterval(timer); // หยุดนับเมื่อหยุดหรือครบรอบ
  }, [isActive]);

  // คำนวณสถานะจากเวลาที่ผ่านไป (ไม่ต้องเก็บเป็น state เพิ่ม)
  const round = Math.min(ROUNDS, Math.floor(elapsed / ROUND_TIME) + 1);
  const secInRound = elapsed % ROUND_TIME;
  const isInhale = secInRound < INHALE;
  const countdown = isInhale ? INHALE - secInRound : ROUND_TIME - secInRound;

  function handleClick() {
    if (isActive) {
      setRunning(false); // หยุดกลางทาง
      setElapsed(0);
    } else {
      setElapsed(0); // เริ่มใหม่ (รวมถึงหลังทำครบแล้ว)
      setRunning(true);
    }
  }

  // circleText = ข้อความที่โปรแกรมอ่านหน้าจออ่านออกเสียง (เปลี่ยนแค่ทุก 4 วินาที)
  // ตัวเลขนับถอยหลังแยกออกมา ไม่ให้ถูกอ่านทุกวินาที
  let circleText = (
    <>
      พร้อมเมื่อไหร่
      <br />
      กดเริ่มได้เลย
    </>
  );
  let hint = `หายใจตามวงกลม ${ROUNDS} รอบ ใช้เวลาประมาณ ${TOTAL_TIME} วินาที`;
  if (isActive) {
    circleText = `${isInhale ? "หายใจเข้า" : "หายใจออก"} รอบที่ ${round}`;
    hint = `รอบที่ ${round} จาก ${ROUNDS}`;
  } else if (isDone) {
    circleText = "เก่งมากเลย";
    hint = `ครบ ${ROUNDS} รอบแล้ว รู้สึกเบาขึ้นบ้างไหม`;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-3xl bg-white p-8 text-center shadow-sm md:p-10">
      {/* วงกลมขยายตอนหายใจเข้า หดตอนหายใจออก */}
      <div className="grid size-56 place-items-center">
        <div
          className={`grid size-40 place-items-center rounded-full border-2 border-sage-dark bg-sage/50 transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none ${
            isActive && isInhale ? "scale-125" : "scale-100"
          }`}
        >
          <div className="font-hand text-lg font-semibold leading-snug text-leaf">
            {/* sr-only: อ่านออกเสียงอย่างเดียว / aria-hidden: เห็นอย่างเดียว */}
            <p aria-live="polite" className="sr-only">
              {circleText}
            </p>
            <div aria-hidden="true">
              {isActive ? (
                <>
                  {isInhale ? "หายใจเข้า" : "หายใจออก"}
                  <span className="block text-3xl">{countdown}</span>
                </>
              ) : (
                circleText
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-cocoa-soft">{hint}</p>

      <button
        type="button"
        onClick={handleClick}
        className="min-h-11 rounded-full bg-sage px-8 font-semibold hover:bg-sage-dark"
      >
        {isActive ? "หยุด" : isDone ? "เริ่มอีกครั้ง" : "เริ่มหายใจ"}
      </button>
    </div>
  );
}

export default BreathingCard;
