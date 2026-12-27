// กรอบสีขาวกลางจอ ใช้ร่วมกันทั้งหน้าสมัครสมาชิกและหน้าเข้าสู่ระบบ
// isFullHeight = สูงเต็มจอ (หน้าเข้าสู่ระบบแอดมินไม่มี NavBar กับ Footer)
function AuthCard({ children, isFullHeight }) {
  return (
    <main
      className={`grid place-items-center bg-stories px-6 py-12 md:py-16 ${
        isFullHeight ? "min-h-screen" : "min-h-[70vh]"
      }`}
    >
      <div className="w-full max-w-lg rounded-3xl bg-surface px-6 py-10 shadow-sm sm:px-12">
        {children}
      </div>
    </main>
  );
}

export default AuthCard;
