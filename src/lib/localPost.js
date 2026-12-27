// บทความที่มีฉบับแปล (post.en) แสดงตามภาษาที่เลือก ไม่มีก็แสดงต้นฉบับ
export function localPost(post, lang) {
  return lang === "en" && post?.en ? { ...post, ...post.en } : post;
}
