import axios from "axios";

// บทความของเราเก็บเป็นไฟล์ public/posts.json (ยังไม่มี Backend)
// แต่ดึงผ่าน HTTP ด้วย axios เหมือนเรียก API จริง
const POSTS_URL = "/posts.json";

// ใช้งานเหมือน GET /posts ของโจทย์: รับ page, limit, category และตอบกลับหน้าตาเดียวกัน
// ไฟล์ JSON กรองข้อมูลเองไม่ได้ จึงกรองและแบ่งหน้าตรงนี้แทน Server
// วันหลังมี API จริง แก้แค่ไฟล์นี้ไฟล์เดียว: ส่ง params ไปแล้ว return response.data ได้เลย
export async function getPosts({ page = 1, limit = 6, category, signal }) {
  const response = await axios.get(POSTS_URL, {
    params: { page, limit, category },
    signal,
  });

  const matched = category
    ? response.data.filter((post) => post.category === category)
    : response.data;
  const start = (page - 1) * limit;

  return {
    totalPosts: matched.length,
    totalPages: Math.ceil(matched.length / limit),
    currentPage: page,
    limit,
    posts: matched.slice(start, start + limit),
  };
}
