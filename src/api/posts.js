import axios from "axios";

// บทความของเราเก็บเป็นไฟล์ public/posts.json (ยังไม่มี Backend)
// แต่ดึงผ่าน HTTP ด้วย axios เหมือนเรียก API จริง
const POSTS_URL = "/posts.json";

// มีคำค้นอยู่ในชื่อเรื่อง คำโปรย หรือเนื้อหาไหม (ตัวเล็ก-ตัวใหญ่ถือว่าเหมือนกัน)
function hasKeyword(post, keyword) {
  const text = keyword.toLowerCase();
  return [post.title, post.description, post.content].some((part) =>
    part.toLowerCase().includes(text)
  );
}

// ใช้งานเหมือน GET /posts ของโจทย์: รับ page, limit, category, keyword และตอบกลับหน้าตาเดียวกัน
// ไฟล์ JSON กรองข้อมูลเองไม่ได้ จึงกรองและแบ่งหน้าตรงนี้แทน Server
// วันหลังมี API จริง แก้แค่ไฟล์นี้ไฟล์เดียว: ส่ง params ไปแล้ว return response.data ได้เลย
export async function getPosts({ page = 1, limit = 6, category, keyword, signal }) {
  const response = await axios.get(POSTS_URL, {
    params: { page, limit, category, keyword },
    signal,
  });

  // ไม่ส่ง category หรือ keyword มา = ไม่กรองเรื่องนั้น
  const matched = response.data.filter(
    (post) => (!category || post.category === category) && (!keyword || hasKeyword(post, keyword))
  );
  const start = (page - 1) * limit;
  const totalPages = Math.ceil(matched.length / limit);

  return {
    totalPosts: matched.length,
    totalPages,
    currentPage: page,
    nextPage: page < totalPages ? page + 1 : null,
    limit,
    posts: matched.slice(start, start + limit),
  };
}

// ใช้งานเหมือน GET /posts/:postId: ขอบทความเดียวด้วย id
// ไม่มีบทความนั้นจะได้ undefined (postId จาก URL เป็นตัวหนังสือ จึงแปลง id เป็นตัวหนังสือก่อนเทียบ)
export async function getPostById(postId, { signal } = {}) {
  const response = await axios.get(POSTS_URL, { signal });
  return response.data.find((post) => String(post.id) === postId);
}
