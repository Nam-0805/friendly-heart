import { useEffect } from "react";
import { CircleAlert } from "lucide-react";
import { Link } from "react-router";

// ใช้ทั้งตอนเข้า URL ที่ไม่มีในเว็บ และตอนเปิดบทความที่ไม่มีอยู่จริง
function NotFoundPage({ message = "ลิงก์นี้อาจพิมพ์ผิด หรือหน้านี้ถูกย้ายไปแล้ว" }) {
  useEffect(() => {
    document.title = "ไม่พบหน้านี้ · Friendly Heart";
    return () => {
      document.title = "Friendly Heart";
    };
  }, []);

  return (
    <main className="grid min-h-[70vh] place-items-center bg-stories px-6 py-20 text-center">
      <div className="flex flex-col items-center">
        <CircleAlert className="size-16 text-rose" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="mt-6 font-hand text-3xl font-bold md:text-4xl">ไม่พบหน้านี้</h1>
        <p className="mt-3 text-cocoa-soft">{message}</p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-sage px-7 py-3 font-semibold hover:bg-sage-dark"
        >
          กลับหน้าแรก
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
