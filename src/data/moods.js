// อารมณ์ที่ให้เลือก + สิ่งที่ชวนทำเมื่อเลือก
export const moods = [
  {
    id: "tired",
    label: "เหนื่อย",
    faceColor: "fill-[#FFE29A]",
    message: "เหนื่อยมาทั้งวันเลยนะ ลองพักสายตาแล้วหายใจช้า ๆ ด้วยกันสักนาทีไหม",
    link: { href: "#breathe", label: "พักใจ 1 นาที" },
  },
  {
    id: "anxious",
    label: "กังวล",
    faceColor: "fill-[#CFEBDD]",
    message: "ใจวิ่งไปข้างหน้าเยอะเลยใช่ไหม ลองพากลับมาอยู่กับตอนนี้ด้วยเทคนิค 5-4-3-2-1",
    link: { href: "#breathe", label: "ลองกลับมาอยู่กับตอนนี้" },
  },
  {
    id: "lonely",
    label: "เหงา",
    faceColor: "fill-[#DCDDF5]",
    message: "ในสวนมีเพื่อน ๆ เล่าเรื่องเล็ก ๆ ไว้เยอะเลย ลองแวะไปอ่านดูนะ",
    link: { href: "#stories", label: "ไปสวนเรื่องดี ๆ" },
  },
  {
    id: "sad",
    label: "เศร้า",
    faceColor: "fill-[#C9DDF2]",
    message: "เศร้าได้นะ ไม่ต้องรีบหาย ลองอ่านเรื่องที่อาจช่วยโอบใจเราไว้",
    link: { href: "#articles", label: "อ่านบทความ" },
  },
  {
    id: "ok",
    label: "โอเค",
    faceColor: "fill-[#FCD0D8]",
    message: "ดีใจด้วยนะ วันนี้มีเรื่องเล็ก ๆ ที่ทำให้ยิ้มได้ไหม อยากแบ่งให้คนอื่นด้วยหรือเปล่า",
    link: { href: "#stories", label: "แบ่งปันเรื่องดี ๆ" },
  },
  {
    id: "not-ok",
    label: "ไม่ไหวเลย",
    faceColor: "fill-[#F0DDD0]",
    message: "ขอบคุณที่บอกกันนะ ถ้ารู้สึกหนักเกินไป คุยกับผู้เชี่ยวชาญได้ที่สายด่วนสุขภาพจิต 1323 ตลอด 24 ชั่วโมง",
    link: { href: "tel:1323", label: "โทร 1323" },
  },
];
