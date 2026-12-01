import logo from "../assets/logo-icon.png";

function NavBar() {
  return (
    <nav className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 md:px-8 md:py-6">
        {/* โลโก้ */}
        <a href="/" className="flex items-center gap-2.5">
          <img src={logo} alt="Friendly Heart" className="h-9 w-auto md:h-11" />
          <span className="hidden font-hand text-2xl font-bold text-rose sm:inline">
            Friendly Heart
          </span>
        </a>

        {/* เมนู + ปุ่ม */}
        <div className="flex items-center gap-2">
          <a href="#articles" className="hidden px-3.5 py-3 hover:text-rose md:block">
            บทความ
          </a>
          <a href="#about" className="hidden px-3.5 py-3 hover:text-rose md:block">
            เกี่ยวกับ Friendly Heart
          </a>
          <a
            href="#login"
            className="rounded-full border border-cocoa/35 bg-white/60 px-4 py-2 text-sm hover:bg-white md:px-[22px] md:py-[11px] md:text-base"
          >
            Log in
          </a>
          <a
            href="#signup"
            className="rounded-full bg-sage px-4 py-2 text-sm font-semibold hover:bg-sage-dark md:px-[22px] md:py-3 md:text-base"
          >
            Sign up
          </a>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;