import axios from "axios";

// บทความของเราเก็บเป็นไฟล์ public/posts.json (ยังไม่มี Backend)
// แต่ดึงผ่าน HTTP ด้วย axios เหมือนเรียก API จริง
const POSTS_URL = "/posts.json";

// ไฟล์ JSON เขียนทับจากหน้าเว็บไม่ได้ บทความที่แอดมินสร้าง แก้ หรือลบ จึงเก็บไว้ในตัวแปรนี้
// ทุกหน้าอ่านจากที่เดียวกัน เผยแพร่แล้วหน้าแรกจึงเห็นทันที แต่รีเฟรชแล้วจะกลับเป็นเหมือนเดิม
let posts = null;

async function loadPosts(config) {
  const response = await axios.get(POSTS_URL, config);
  // ??= ใส่ค่าเฉพาะครั้งแรก ครั้งต่อไปไม่เอาข้อมูลจากไฟล์มาทับของที่แก้ไว้
  posts ??= response.data.map((post) => ({ ...post, status: "published" }));
  return posts;
}

// มีคำค้นอยู่ในชื่อเรื่อง คำโปรย หรือเนื้อหาไหม (ตัวเล็ก-ตัวใหญ่ถือว่าเหมือนกัน)
function hasKeyword(post, keyword) {
  const text = keyword.toLowerCase();
  // ค้นในฉบับแปลภาษาอังกฤษด้วย (ถ้ามี)
  return [post, post.en ?? {}]
    .flatMap(({ title, description, content }) => [title, description, content])
    .some((part) => part?.toLowerCase().includes(text));
}

// ---------- สำหรับคนอ่าน: เห็นเฉพาะบทความที่เผยแพร่แล้ว ----------

// ใช้งานเหมือน GET /posts ของโจทย์: รับ page, limit, category, keyword และตอบกลับหน้าตาเดียวกัน
// ไฟล์ JSON กรองข้อมูลเองไม่ได้ จึงกรองและแบ่งหน้าตรงนี้แทน Server
// วันหลังมี API จริง แก้แค่ไฟล์นี้ไฟล์เดียว: ส่ง params ไปแล้ว return response.data ได้เลย
export async function getPosts({ page = 1, limit = 6, category, keyword, signal }) {
  const allPosts = await loadPosts({ params: { page, limit, category, keyword }, signal });

  // ไม่ส่ง category หรือ keyword มา = ไม่กรองเรื่องนั้น
  const matched = allPosts.filter(
    (post) =>
      post.status === "published" &&
      (!category || post.category === category) &&
      (!keyword || hasKeyword(post, keyword))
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
// ไม่มีบทความนั้น (หรือยังเป็นฉบับร่าง) จะได้ undefined
export async function getPostById(postId, { signal } = {}) {
  const post = await getAdminPostById(postId, { signal });
  return post?.status === "published" ? post : undefined;
}

// หัวใจที่แต่ละคนกด เช่น { "nami@example.com": [1, 3] } รีเฟรชแล้วหาย เพราะยังไม่มี Backend
const likedPosts = {};

export const hasLiked = (email, postId) => (likedPosts[email] ?? []).includes(postId);

// กดแล้วกดซ้ำ = เอาหัวใจออก / คืนค่าว่าตอนนี้กดหัวใจอยู่ไหม
export function toggleLike(email, postId) {
  const mine = likedPosts[email] ?? [];
  likedPosts[email] = mine.includes(postId) ? mine.filter((id) => id !== postId) : [...mine, postId];
  return hasLiked(email, postId);
}

// ---------- สำหรับสมาชิกและแอดมิน: เห็นบทความที่ยังไม่เผยแพร่ด้วย ----------

export async function getAdminPosts() {
  return loadPosts();
}

// บทความที่สมาชิกคนนี้เขียน (บทความใน posts.json ไม่มี authorEmail จึงไม่ใช่ของใคร)
export async function getMyPosts(email) {
  const allPosts = await loadPosts();
  return allPosts.filter((post) => post.authorEmail === email);
}

// postId จาก URL เป็นตัวหนังสือ จึงแปลง id เป็นตัวหนังสือก่อนเทียบ
export async function getAdminPostById(postId, { signal } = {}) {
  const allPosts = await loadPosts({ signal });
  return allPosts.find((post) => String(post.id) === postId);
}

export async function createPost(newPost) {
  const allPosts = await loadPosts();
  const id = Math.max(0, ...allPosts.map((post) => post.id)) + 1;
  const post = { ...newPost, id, date: new Date().toISOString(), likes: 0 };
  posts = [post, ...allPosts]; // เรื่องใหม่อยู่บนสุด
}

export async function updatePost(id, changes) {
  const allPosts = await loadPosts();
  posts = allPosts.map((post) => {
    if (post.id !== id) return post;
    // เพิ่งได้เผยแพร่: นับวันที่ของบทความจากวันนี้
    const isNewlyPublished = changes.status === "published" && post.status !== "published";
    const date = isNewlyPublished ? new Date().toISOString() : post.date;
    // แก้ข้อความแล้ว คำแปลเดิมไม่ตรงกับต้นฉบับ จึงเอาออก
    const isTextChanged = ["title", "description", "content"].some(
      (key) => key in changes && changes[key] !== post[key]
    );
    return { ...post, ...changes, date, en: isTextChanged ? undefined : post.en };
  });
}

export async function deletePost(id) {
  const allPosts = await loadPosts();
  posts = allPosts.filter((post) => post.id !== id);
}

// เปลี่ยนชื่อหมวดในทุกบทความที่ใช้หมวดนั้นอยู่ (newName เป็น null = ไม่มีหมวด)
export async function replaceCategoryInPosts(oldName, newName) {
  const allPosts = await loadPosts();
  posts = allPosts.map((post) => (post.category === oldName ? { ...post, category: newName } : post));
}
