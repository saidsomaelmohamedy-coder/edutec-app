import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      dir="rtl"
      className="
        fixed left-1/2 top-5 z-50 w-[92%] max-w-6xl
        -translate-x-1/2
        rounded-full border border-white/70
        bg-white/65 px-5 py-3.5
        shadow-[0_20px_70px_rgba(15,23,42,0.16)]
        backdrop-blur-2xl
      "
    >
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="
            rounded-full px-3 py-2
            text-xl font-black text-[#102a43]
            transition duration-300
            hover:text-[#0ea5e9]
          "
        >
          رحلة الألوان
        </Link>

        <div
          className="
            flex items-center gap-2
            rounded-full border border-white/70
            bg-[#f8fbff]/70 p-1.5
            backdrop-blur-xl
          "
        >
          <Link
            href="/"
            className="
              rounded-full px-5 py-2.5
              text-sm font-extrabold text-[#102a43]
              transition-all duration-300
              hover:bg-[#102a43] hover:text-white
            "
          >
            الرئيسية
          </Link>

          <Link
            href="/courses"
            className="
              rounded-full px-5 py-2.5
              text-sm font-extrabold text-[#102a43]
              transition-all duration-300
              hover:bg-[#0ea5e9] hover:text-white
            "
          >
            الكورسات
          </Link>
        </div>
      </div>
    </nav>
  );
}