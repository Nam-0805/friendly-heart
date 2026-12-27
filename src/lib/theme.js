// โหมดกลางคืน = มี class "dark" ที่ <html> แล้วสีใน .dark (index.css) มาแทนค่าเดิม
// ตอนเปิดเว็บครั้งแรก สคริปต์ใน index.html เป็นคนใส่ class ให้ก่อนวาดหน้า จึงไม่กะพริบขาว
const STORAGE_KEY = "theme"; // ต้องตรงกับใน index.html

export function toggleTheme() {
  const root = document.documentElement;
  const theme = root.classList.contains("dark") ? "light" : "dark";

  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // เบราว์เซอร์ไม่ให้เก็บข้อมูล: ยังสลับได้ แค่ไม่ถูกจำไว้
  }

  const apply = () => root.classList.toggle("dark", theme === "dark");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // เบราว์เซอร์รุ่นเก่าไม่มี startViewTransition ก็เปลี่ยนสีทันที
  if (reduceMotion || !document.startViewTransition) apply();
  else document.startViewTransition(apply);
}
