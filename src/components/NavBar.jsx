import logo from "../assets/logo-icon.png";

function NavBar() {
  return (
    <nav className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-10 md:py-7">
        {/* โลโก้ */}
        <a href="/" className="flex items-center gap-3">
          <img src={logo} alt="Friendly Heart" className="h-11 w-auto md:h-14 lg:h-16" />
          <span className="hidden font-hand text-2xl font-bold text-rose sm:inline md:text-3xl">
            Friendly Heart
          </span>
        </a>

        {/* เมนู + ปุ่ม */}
        <div className="flex items-center gap-2 md:gap-3">
          <a href="#articles" className="hidden px-4 py-3 text-lg hover:text-rose lg:block">
            บทความ
          </a>
          <a href="#about" className="hidden px-4 py-3 text-lg hover:text-rose lg:block">
            เกี่ยวกับ Friendly Heart
          </a>
          <a
            href="#login"
            className="rounded-full border border-cocoa/35 bg-white/60 px-4 py-2 text-sm hover:bg-white md:px-7 md:py-3 md:text-lg"
          >
            Log in
          </a>
          <a
            href="#signup"
            className="rounded-full bg-sage px-4 py-2 text-sm font-semibold hover:bg-sage-dark md:px-7 md:py-3 md:text-lg"
          >
            Sign up
          </a>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;