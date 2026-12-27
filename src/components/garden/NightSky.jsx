// ฉากกลางคืนทับบนภาพทุ่ง: ท้องฟ้ามืดลง มีพระจันทร์ ดาว และหิ่งห้อย (กลางวันซ่อนไว้)
const stars = [
  [8, 9], [17, 20], [26, 7], [33, 26], [41, 13], [48, 5], [54, 22], [61, 10], [67, 28], [73, 6], [79, 18], [94, 8], [96, 27], [12, 33], [58, 35],
];
const fireflies = [
  [6, 82, 0], [15, 70, -2], [24, 88, -3.4], [37, 74, -1.2], [46, 90, -4.1], [55, 68, -2.7], [63, 84, -0.6], [71, 73, -3.8], [82, 88, -1.7], [90, 66, -4.6], [95, 80, -2.4],
];

function NightSky({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 hidden dark:block ${className}`}>
      <div className="absolute inset-0 bg-linear-to-b from-[#2C225C]/80 to-[#171131]/75" />

      {stars.map(([left, top]) => (
        <span
          key={left}
          className="absolute size-[3px] rounded-full bg-[#FFF6DC]/80 shadow-[0_0_6px_1px_rgb(255_246_220/0.5)]"
          style={{ left: `${left}%`, top: `${top}%` }}
        />
      ))}

      <svg
        viewBox="0 0 60 60"
        className="absolute top-[9%] right-[6%] size-14 drop-shadow-[0_0_18px_rgb(248_233_180/0.55)] md:size-20"
      >
        <path d="M38 4A27 27 0 1 0 56 42 23 23 0 0 1 38 4Z" fill="#F6E9B8" />
      </svg>

      {fireflies.map(([left, top, delay]) => (
        <span
          key={left}
          className="absolute size-1.5 rounded-full bg-[#FFE97A] shadow-[0_0_12px_4px_rgb(255_233_122/0.45)] motion-safe:animate-firefly"
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}

export default NightSky;
