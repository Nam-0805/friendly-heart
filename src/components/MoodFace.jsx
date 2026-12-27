// หน้าตาแต่ละอารมณ์: ตา + ปาก (วาดด้วย SVG path)
const FEATURES = {
  tired: (
    <>
      <path d="M14 20h7M27 20h7" />
      <path d="M14 23h7M27 23h7" />
      <path d="M19 32h10" />
    </>
  ),
  anxious: (
    <>
      <circle cx="18" cy="21" r="1.6" className="fill-current" />
      <circle cx="30" cy="21" r="1.6" className="fill-current" />
      <path d="M15 32q1.5-2 3 0t3 0 3 0 3 0 3 0 3 0" />
    </>
  ),
  lonely: (
    <>
      <circle cx="18" cy="21" r="1.6" className="fill-current" />
      <circle cx="30" cy="21" r="1.6" className="fill-current" />
      <path d="M20 32q4-3 8 0" />
    </>
  ),
  sad: (
    <>
      <path d="M14 18l5-2M34 18l-5-2" />
      <circle cx="18" cy="22" r="1.6" className="fill-current" />
      <circle cx="30" cy="22" r="1.6" className="fill-current" />
      <path d="M17 33q7-6 14 0" />
    </>
  ),
  ok: (
    <>
      <circle cx="18" cy="21" r="1.6" className="fill-current" />
      <circle cx="30" cy="21" r="1.6" className="fill-current" />
      <path d="M17 29q7 6 14 0" />
    </>
  ),
  "not-ok": (
    <>
      <path d="M15 21h6" />
      <circle cx="30" cy="21" r="1.6" className="fill-current" />
      <path d="M31 25q-1.5 3 0 4.5 1.5-1.5 0-4.5z" className="fill-sky-300 stroke-sky-400" strokeWidth="1" />
      <path d="M18 33q3-3 6 0t6 0" />
    </>
  ),
};

function MoodFace({ face, colorClass }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="size-14 text-[#3B2E26]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="24" cy="24" r="22" className={colorClass} stroke="none" />
      {FEATURES[face]}
    </svg>
  );
}

export default MoodFace;
