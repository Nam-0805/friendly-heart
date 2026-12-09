// รูปในเครื่องต้อง import เข้ามาก่อน Vite ถึงจะหาเจอตอน build
import tiredImg from "../assets/วันที่ไม่ไหวก็พักได้นะ.jpg";
import letterImg from "../assets/เขียนจดหมายถึงตัวเองเมื่อ 5 ปีก่อน.jpg";
import boxBreathImg from "../assets/หายใจแบบกล่อง 4-4-4-4.jpg";
import cafeImg from "../assets/ร้านกาแฟเล็กๆที่ทำให้ใจ กลับมาเต้นช้าลง.jpg";
import morningImg from "../assets/3 ประโยคที่ควรพูดกับตัวเองทุกเช้า.jpg";
import flowerImg from "../assets/ดอกไม้ไม่ได้บานพร้อมกันทุกดอก.jpg";

export const blogPosts = [
  {
    id: 1,
    image: tiredImg,
    category: "กำลังใจ",
    title: "วันที่ไม่ไหว ก็พักได้นะ",
    description: "ความเหนื่อยไม่ใช่ความอ่อนแอ บางวันแค่ผ่านไปได้ก็เก่งมากแล้ว",
    author: "Nami",
    date: "2 ธ.ค. 2569",
  },
  {
    id: 2,
    image: letterImg,
    category: "รักตัวเอง",
    title: "เขียนจดหมายถึงตัวเองเมื่อ 5 ปีก่อน",
    description: "ลองบอกสิ่งที่อยากให้ตัวเองในวันนั้นรู้ แล้วจะเห็นว่าเราเดินมาไกลแค่ไหน",
    author: "Nami",
    date: "28 พ.ย. 2569",
  },
  {
    id: 3,
    image: boxBreathImg,
    category: "ใจสงบ",
    title: "หายใจแบบกล่อง 4-4-4-4",
    description: "วิธีง่าย ๆ ที่ทำได้ทุกที่ เวลาใจเต้นเร็วหรือคิดวนไม่หยุด",
    author: "Nami",
    date: "24 พ.ย. 2569",
  },
  {
    id: 4,
    image: cafeImg,
    category: "เรื่องเล่า",
    title: "ร้านกาแฟเล็ก ๆ ที่ทำให้ใจกลับมาเต้นช้าลง",
    description: "เรื่องเล่าจากบ่ายวันหนึ่งที่ได้นั่งเฉย ๆ โดยไม่ต้องทำอะไร",
    author: "Nami",
    date: "19 พ.ย. 2569",
  },
  {
    id: 5,
    image: morningImg,
    category: "รักตัวเอง",
    title: "3 ประโยคที่ควรพูดกับตัวเองทุกเช้า",
    description: "คำใจดีที่เราชอบให้คนอื่น ลองหันกลับมาให้ตัวเองบ้าง",
    author: "Nami",
    date: "15 พ.ย. 2569",
  },
  {
    id: 6,
    image: flowerImg,
    category: "กำลังใจ",
    title: "ดอกไม้ไม่ได้บานพร้อมกันทุกดอก",
    description: "แต่ละคนมีจังหวะของตัวเอง ช้ากว่าคนอื่นไม่ได้แปลว่าไม่บาน",
    author: "Nami",
    date: "10 พ.ย. 2569",
  },
];
