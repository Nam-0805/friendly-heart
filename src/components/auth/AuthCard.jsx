// กรอบสีขาวกลางจอ ใช้ร่วมกันทั้งหน้าสมัครสมาชิกและหน้าเข้าสู่ระบบ
function AuthCard({ children }) {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-stories px-6 py-12 md:py-16">
      <div className="w-full max-w-lg rounded-3xl bg-white px-6 py-10 shadow-sm sm:px-12">
        {children}
      </div>
    </main>
  );
}

export default AuthCard;
