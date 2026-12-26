// แถบหัวข้อบนสุดของทุกหน้าแอดมิน: ชื่อหน้าอยู่ซ้าย ปุ่ม (children) อยู่ขวา
// tabIndex -1: ให้โฟกัสมาที่หัวข้อได้หลังลบรายการ
function AdminHeader({ title, children }) {
  return (
    <header className="border-b border-cocoa/10 px-6 py-4 lg:px-12">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h1 tabIndex={-1} className="font-hand text-2xl font-bold">
          {title}
        </h1>
        {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
      </div>
    </header>
  );
}

export default AdminHeader;
