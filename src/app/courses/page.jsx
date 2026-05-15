import CourseCard from "../components/coursecard";

export default function CoursesPage() {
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

      <section className="relative z-10 flex w-full max-w-6xl items-center justify-center">
        <CourseCard
          image="/course.png"
          title="دليل الألوان في التصميم الجرافيكي"
          instructor="أ. أسماء محمد سيد"
          href="/courses"
        />
      </section>
    </main>
  );
}