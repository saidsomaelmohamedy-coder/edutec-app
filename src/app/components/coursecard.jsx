import Image from "next/image";
import Link from "next/link";

export default function CourseCard({
  image = "/course.png",
  title = "دليل الألوان في التصميم الجرافيكي",
  instructor = "أ. أسماء محمد سيد",
  href = "/courses",
}) {
  return (
    <article
      dir="ltr"
      className="
        grid w-full max-w-5xl overflow-hidden rounded-[2.6rem]
        border border-white/75
        bg-white/58
        shadow-[0_35px_110px_rgba(15,23,42,0.18)]
        backdrop-blur-2xl
        transition-all duration-500
        hover:-translate-y-2
        hover:bg-white/70
        hover:shadow-[0_45px_130px_rgba(37,99,235,0.25)]
        md:grid-cols-[40%_60%]
      "
    >
      <div className="relative min-h-75 overflow-hidden bg-[#dbeafe]/80 md:min-h-112.5">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-cover transition duration-700 hover:scale-105"
          priority
        />

        <div className="absolute inset-0 bg-linear-to-r from-transparent via-[#2563eb]/5 to-[#102a43]/25" />
      </div>

      <div
        dir="rtl"
        className="
          flex flex-col justify-between
          bg-white/35
          p-7 text-right
          md:p-10
        "
      >
        <div>
          <div className="mb-5 flex flex-wrap justify-start gap-3">
            <span className="rounded-full border border-white/80 bg-[#eff6ff]/85 px-4 py-2 text-xs font-black text-[#2563eb] backdrop-blur-xl">
              كورس تعليمي
            </span>

            <span className="rounded-full border border-white/80 bg-[#ecfeff]/85 px-4 py-2 text-xs font-black text-[#0f766e] backdrop-blur-xl">
              تصميم جرافيكي
            </span>

            <span className="rounded-full border border-white/80 bg-[#ede9fe]/85 px-4 py-2 text-xs font-black text-[#6d28d9] backdrop-blur-xl">
              مستوى مبتدئ
            </span>
          </div>

          <h2
            className="
              max-w-xl
              bg-linear-to-l from-[#102a43] via-[#2563eb] to-[#0f766e]
              bg-clip-text
              text-3xl font-black leading-snug text-transparent
              md:text-4xl
            "
          >
            {title}
          </h2>

          <p className="mt-5 max-w-xl text-lg font-bold leading-9 text-[#334155]">
            كورس مبسط يساعد الطلاب على فهم الألوان ودلالتها واستخدامها في
            التصميم الجرافيكي بطريقة منظمة وواضحة وجذابة.
          </p>

          <div
            className="
              mt-7 rounded-[1.8rem]
              border border-white/80
              bg-white/65 p-5
              shadow-sm backdrop-blur-xl
            "
          >
            <p className="text-sm font-extrabold text-[#2563eb]">
              اسم المحاضر
            </p>

            <p className="mt-1 text-xl font-black text-[#102a43]">
              {instructor}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div
              className="
                rounded-[1.8rem] border border-white/80
                bg-white/65 p-4 text-right
                shadow-sm backdrop-blur-xl
              "
            >
              <p className="text-xs font-extrabold text-[#0f766e]">
                عدد الدروس
              </p>

              <p className="mt-1 text-lg font-black text-[#102a43]">
                4 دروس
              </p>
            </div>

            <div
              className="
                rounded-[1.8rem] border border-white/80
                bg-[#ecfeff]/75 p-4 text-right
                shadow-sm backdrop-blur-xl
              "
            >
              <p className="text-xs font-extrabold text-[#0f766e]">
                نوع الكورس
              </p>

              <p className="mt-1 text-lg font-black text-[#102a43]">
                تفاعلي
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href={href}
            className="
              inline-flex w-full items-center justify-center gap-2
              rounded-full
              bg-linear-to-l from-[#102a43] via-[#2563eb] to-[#14b8a6]
              px-7 py-4
              text-base font-black text-white
              shadow-[0_18px_45px_rgba(37,99,235,0.35)]
              transition-all duration-300
              hover:scale-[1.03]
              hover:shadow-[0_24px_60px_rgba(20,184,166,0.40)]
            "
          >
            ابدأي الكورس
            <span className="text-xl">←</span>
          </Link>
        </div>
      </div>
    </article>
  );
}