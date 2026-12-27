// กลีบดอกไม้ปลิวและผีเสื้อในทุ่ง เป็นของตกแต่งอย่างเดียว
// hidden motion-safe:block = คนที่ตั้งเครื่องให้ลดการเคลื่อนไหวจะไม่เห็นส่วนนี้
const petals = [
  { top: "18%", size: 13, delay: "0s" },
  { top: "34%", size: 10, delay: "5s" },
  { top: "12%", size: 11, delay: "9s" },
];

function FieldBreeze() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden motion-safe:block">
      {petals.map((petal) => (
        <span
          key={petal.delay}
          className="absolute -left-6 animate-drift rounded-[80%_0] bg-heart-fill/80"
          style={{ top: petal.top, width: petal.size, height: petal.size, animationDelay: petal.delay }}
        />
      ))}
      <svg viewBox="0 0 60 44" className="absolute top-[7%] left-[74%] w-9 animate-flutter md:top-[14%] md:left-[64%] md:w-11">
        <g className="origin-center animate-flap [transform-box:fill-box]">
          <ellipse cx="16" cy="15" rx="15" ry="10" fill="#f4a988" transform="rotate(-24 16 15)" />
          <ellipse cx="44" cy="15" rx="15" ry="10" fill="#f6b8c9" transform="rotate(24 44 15)" />
          <ellipse cx="19" cy="32" rx="11" ry="8" fill="#f6c445" transform="rotate(20 19 32)" />
          <ellipse cx="41" cy="32" rx="11" ry="8" fill="#f49ac1" transform="rotate(-20 41 32)" />
        </g>
        <rect x="28" y="8" width="4" height="28" rx="2" fill="#6b4a35" />
      </svg>
    </div>
  );
}

export default FieldBreeze;
