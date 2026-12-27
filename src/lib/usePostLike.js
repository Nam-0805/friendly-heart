import { useState } from "react";
import { hasLiked, toggleLike } from "@/api/posts";
import { useAuth } from "@/auth/AuthContext";

// หัวใจของบทความ ใช้ร่วมกันทั้งการ์ดหน้าแรกและหน้าอ่าน ตัวเลขจึงตรงกันเสมอ
// likes = จำนวนที่มากับบทความ แล้วบวก 1 เมื่อเรากดเอง
export function usePostLike(postId, likes) {
  const { user } = useAuth();
  const [liked, setLiked] = useState(() => hasLiked(user?.email, postId));
  const isLiked = Boolean(user) && liked;

  return {
    isLiked,
    totalLikes: likes + (isLiked ? 1 : 0),
    toggle: () => setLiked(toggleLike(user.email, postId)),
  };
}
