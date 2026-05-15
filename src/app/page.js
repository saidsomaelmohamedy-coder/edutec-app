import Link from "next/link";

export default function HomePage() {
  return (
    <main
      dir="rtl"
      className="
        relative flex min-h-screen items-center justify-center
        overflow-hidden
        bg-linear-to-br from-[#f8fbff] via-[#e0f2fe] to-[#ede9fe]
        px-5 pb-14 pt-32
      "
    >
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#38bdf8]/35 blur-3xl" />
      <div className="absolute top-36 -left-32 h-96 w-96 rounded-full bg-[#818cf8]/35 blur-3xl" />
      <div className="absolute -bottom-32 right-1/3 h-80 w-80 rounded-full bg-[#14b8a6]/25 blur-3xl" />
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />

      <section
        className="
          relative z-10 mx-auto max-w-4xl
          rounded-[2.8rem] border border-white/75
          bg-white/58 p-8 text-center
          shadow-[0_35px_110px_rgba(15,23,42,0.18)]
          backdrop-blur-2xl
          md:p-14
        "
      >
        <span
          className="
            inline-flex rounded-full border border-white/80
            bg-[#ecfeff]/80 px-5 py-2
            text-sm font-black text-[#0f766e]
            shadow-sm backdrop-blur-xl
          "
        >
          أهلًا بكِ في رحلة الألوان
        </span>

        <h1
          className="
            mx-auto mt-6 max-w-3xl
            bg-linear-to-l from-[#102a43] via-[#2563eb] to-[#0f766e]
            bg-clip-text
            text-4xl font-black leading-tight text-transparent
            md:text-6xl
          "
        >
          دليل الألوان في التصميم الجرافيكي
        </h1>

        <p
          className="
            mx-auto mt-6 max-w-2xl
            text-lg font-bold leading-9 text-[#334155]
            md:text-xl
          "
        >
          مرحبًا بكِ في تجربة تعليمية ممتعة تساعدك على فهم الألوان،
          دلالاتها، وطريقة استخدامها في التصميم الجرافيكي بأسلوب واضح
          ومنظم وجذاب.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/courses"
            className="
              inline-flex items-center justify-center gap-2
              rounded-full
              bg-linear-to-l from-[#102a43] via-[#2563eb] to-[#14b8a6]
              px-8 py-4
              text-base font-black text-white
              shadow-[0_18px_45px_rgba(37,99,235,0.35)]
              transition-all duration-300
              hover:scale-[1.04]
              hover:shadow-[0_24px_60px_rgba(20,184,166,0.38)]
            "
          >
            الذهاب للكورسات
            <span>←</span>
          </Link>

          <span
            className="
              rounded-full border border-white/75
              bg-white/65 px-6 py-4
              text-sm font-extrabold text-[#2563eb]
              backdrop-blur-xl
            "
          >
            مناسب للمبتدئين
          </span>
        </div>
      </section>
    </main>
  );
}