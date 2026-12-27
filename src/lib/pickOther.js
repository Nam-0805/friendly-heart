// สุ่ม 1 อย่างจากรายการ โดยไม่ให้ซ้ำกับอันที่แสดงอยู่ตอนนี้
export function pickOther(list, current) {
  const others = list.filter((item) => item !== current);
  return others[Math.floor(Math.random() * others.length)];
}
