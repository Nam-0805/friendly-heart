import { useEffect } from "react";

// ตั้งชื่อบนแท็บเบราว์เซอร์ และคืนชื่อเดิมเมื่อออกจากหน้านั้น
export function usePageTitle(title) {
  useEffect(() => {
    if (!title) return;
    document.title = `${title} · Friendly Heart`;
    return () => {
      document.title = "Friendly Heart";
    };
  }, [title]);
}
