// หมวดของเรื่องดี ๆ
export const storyTags = [
  { name: "ความสุขเล็ก ๆ" },
  { name: "วันนี้ได้ช่วยใคร" },
  { name: "ก้าวข้ามได้แล้ว" },
  { name: "ขอบคุณ" },
];

// ปุ่มส่งความรู้สึกใต้แต่ละเรื่อง (ตั้งใจไม่แสดงตัวเลข จะได้ไม่มีใครเอาไปเทียบกัน)
export const reactionNames = ["กอด", "ดีใจด้วย", "ฉันก็เคย"];

// เรื่องตัวอย่างในสวน (ใหม่สุดอยู่บน) isSample ทำให้การ์ดติดป้าย "ตัวอย่าง"
// spot = ลำดับที่ของดอกในทุ่ง ปลูกแล้วไม่ย้ายที่
export const initialStories = [
  {
    id: 1,
    spot: 0,
    isSample: true,
    flower: "daisy",
    tag: "ความสุขเล็ก ๆ",
    author: "ฝ้าย",
    when: "เช้านี้",
    text: "เช้านี้เห็นเมฆรูปกระต่ายน้อยลอยอยู่เหนือตึกที่ทำงาน ยิ้มทั้งวันเลย",
    image: "/images/garden/bunny-cloud.svg",
    imageAlt: "ภาพวาดเมฆรูปกระต่ายลอยเหนือตึก",
    allowTalk: true,
    comments: [
      { id: 1, author: "ต้นกล้า", text: "น่ารักมาก เมื่อวานเราเห็นเป็นรูปปลาวาฬ" },
      { id: 2, author: "ฝ้าย", text: "งั้นพรุ่งนี้มาดูด้วยกันว่าจะเป็นตัวอะไร" },
    ],
  },
  {
    id: 2,
    spot: 1,
    isSample: true,
    flower: "dandelion",
    tag: "วันนี้ได้ช่วยใคร",
    author: "ไม่ระบุชื่อ",
    when: "เมื่อวาน",
    text: "ช่วยคุณยายข้างบ้านถือของขึ้นบันได คุณยายให้ส้มมาสองลูก หวานมาก",
    allowTalk: true,
    comments: [{ id: 1, author: "ใบเตย", text: "อ่านแล้วคิดถึงคุณยายเลย ขอบคุณที่ใจดีนะ" }],
  },
  {
    id: 3,
    spot: 2,
    isSample: true,
    flower: "poppy",
    tag: "ก้าวข้ามได้แล้ว",
    author: "ต้นกล้า",
    when: "เมื่อวาน",
    text: "สอบไม่ผ่านมาสองครั้ง วันนี้ผ่านแล้ว ขอบคุณตัวเองที่ไม่ยอมแพ้",
    allowTalk: true,
    comments: [],
  },
  {
    id: 4,
    spot: 3,
    isSample: true,
    flower: "lupine",
    tag: "ขอบคุณ",
    author: "ใบเตย",
    when: "2 วันก่อน",
    text: "ขอบคุณเพื่อนที่ทักมาถามว่ากินข้าวหรือยัง ประโยคเดียวแต่อุ่นมาก",
    allowTalk: false,
    comments: [],
  },
];
