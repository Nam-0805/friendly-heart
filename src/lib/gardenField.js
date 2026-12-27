// คำนวณว่าดอกแต่ละดอกยืนตรงไหนของทุ่ง
const IMAGE_WIDTH = 2048; // ขนาดจริงของภาพทุ่ง meadow.webp
const IMAGE_HEIGHT = 1152;

// ขอบเนินหญ้าในภาพ วัดจากซ้ายไปขวา 11 จุด (0 = บนสุดของภาพ, 1 = ล่างสุด)
const HILL_LINE = [0.65, 0.65, 0.65, 0.65, 0.66, 0.69, 0.71, 0.68, 0.66, 0.64, 0.61];

// ที่ปลูกหลัก: [ระยะจากกลางจอ (px), ความลึก] ความลึก 0 = ไกลสุดบนเนิน, 1 = ใกล้สุดด้านหน้า
const DESKTOP_SPOTS = [
  [-500, 0.5], [390, 0.6], [-270, 0.42], [580, 0.36],
  [-90, 0.55], [150, 0.4], [-620, 0.3], [-390, 0.68],
];
const MOBILE_SPOTS = [[-128, 0.5], [46, 0.62], [-44, 0.34], [132, 0.4], [-86, 0.7], [140, 0.7]];

// ภาพใช้ object-cover: ขยายจนเต็มกรอบ แล้วชิดล่าง (จอใหญ่อยู่กลาง มือถือชิดขวาให้เห็นต้นไม้)
function getHillTop(x, width, height) {
  const scale = Math.max(width / IMAGE_WIDTH, height / IMAGE_HEIGHT);
  const left = (width - IMAGE_WIDTH * scale) * (width < 768 ? 1 : 0.5);
  const top = height - IMAGE_HEIGHT * scale;

  // หาว่า x อยู่ระหว่างจุดไหนของ HILL_LINE แล้วเฉลี่ยความสูงของ 2 จุดนั้น
  const position = Math.min(9.99, Math.max(0, ((x - left) / (IMAGE_WIDTH * scale)) * 10));
  const index = Math.floor(position);
  const line = HILL_LINE[index] + (HILL_LINE[index + 1] - HILL_LINE[index]) * (position - index);
  return top + line * IMAGE_HEIGHT * scale;
}

// คูณเลขทศนิยมแล้วเอาเศษ: ได้เลข 0-1 ที่กระจายทั่ว แต่ลำดับเดิมได้เลขเดิมเสมอ
const spread = (n, step, start) => (n * step + start) % 1;

// จุดบนพื้นหญ้า: x = โคนต้น, depth = ความลึก → คืนค่า y ของโคนต้น
const getGroundY = (x, depth, width, height) => {
  const hillTop = getHillTop(x, width, height);
  return hillTop + (height - hillTop) * depth;
};

// ดอกของเรื่องในสวน: spot = ลำดับที่ปลูก / width, height = ขนาดของทุ่งตอนนี้
export function getFlowerPlace(spot, width, height) {
  const isMobile = width < 768;
  const spots = isMobile ? MOBILE_SPOTS : DESKTOP_SPOTS;
  const isMainSpot = spot < spots.length;

  let x;
  let depth;
  if (isMainSpot) {
    const [offset, spotDepth] = spots[spot];
    x = width / 2 + (isMobile ? offset : (offset / 1440) * width);
    depth = spotDepth;
  } else {
    // ที่หลักเต็มแล้ว: ขึ้นเป็นดอกเล็ก ๆ บนเนินด้านหลัง
    const n = spot - spots.length;
    x = width * (0.06 + 0.88 * spread(n, 0.7548777, 0.13));
    depth = 0.04 + 0.2 * spread(n, 0.5698403, 0.42);
  }

  x = Math.min(width - 40, Math.max(40, x)); // จอแคบมาก: ไม่ให้ดอกล้นขอบ

  return {
    x,
    y: getGroundY(x, depth, width, height),
    size: (isMobile ? 50 : 58) * (0.45 + 0.55 * depth), // ความกว้างของดอก ยิ่งใกล้ยิ่งใหญ่
    depth,
    isMainSpot,
  };
}

// สุ่มเลข 0-1 แบบได้ค่าเดิมทุกครั้ง (Math.random จะทำให้ดอกย้ายที่ทุกครั้งที่ย่อ-ขยายจอ)
const pseudoRandom = (n) => {
  const value = Math.sin(n) * 43758.5453;
  return value - Math.floor(value);
};

// ดอกจำลอง: ดอกที่ order ของทุ่งจำลอง (0 ถึง 999) ขึ้นปนกันแบบทุ่งธรรมชาติ ไม่เรียงเป็นแถว
export function getSimPlace(order, width, height) {
  const x = width * pseudoRandom(order * 127.1 + 311.7);
  const depth = 0.02 + 0.93 * pseudoRandom(order * 127.1 + 623.4);
  return {
    kind: pseudoRandom(order * 127.1 + 935.1), // 0-1 ใช้เลือกว่าเป็นดอกอะไร
    x,
    y: getGroundY(x, depth, width, height),
    size: (width < 768 ? 22 : 28) * (0.4 + 0.6 * depth),
  };
}
