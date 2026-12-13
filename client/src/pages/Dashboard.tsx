import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CirclePlay,
  Clock3,
  Code2,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { courses, videoLessons } from "../data/learningContent";
import { useAuthStore } from "../store/useAuthStore";
import { getYouTubeVideoId } from "../utils/youtube";

const courseColors: Record<string, string> = {
  web: "bg-sky-100 text-sky-800",
  javascript: "bg-amber-100 text-amber-800",
  typescript: "bg-blue-100 text-blue-800",
  react: "bg-cyan-100 text-cyan-800",
  node: "bg-lime-100 text-lime-800",
  express: "bg-stone-100 text-stone-800",
  mongodb: "bg-emerald-100 text-emerald-800",
  mern: "bg-violet-100 text-violet-800",
};

export function DashboardPage() {
  const username = useAuthStore((state) => state.username);
  const [activeLessonId, setActiveLessonId] = useState(videoLessons[0].id);
  const activeLesson =
    videoLessons.find((lesson) => lesson.id === activeLessonId) ??
    videoLessons[0];
  const videoId = getYouTubeVideoId(activeLesson.youtubeUrl);
  const activeCourse = courses.find(
    (course) => course.id === activeLesson.courseId,
  );

  function chooseLesson(id: string) {
    const lesson = videoLessons.find((item) => item.id === id);
    if (!lesson) return;
    setActiveLessonId(lesson.id);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:pt-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-9 text-white sm:px-10 sm:py-12">
        <div className="absolute -right-10 -top-24 size-72 rounded-full bg-teal/50 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/75">
              <Sparkles size={14} className="text-sun" />
              Your learning space
            </p>
            <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
              Keep building, {username}.
            </h1>
            <p className="mt-4 max-w-xl leading-7 text-white/65">
              Follow a full-stack path, practise the concepts, and keep your
              momentum going one lesson at a time.
            </p>
          </div>
          <Link
            to="/dashboard/assessments"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sun px-6 py-3 font-semibold text-ink transition hover:bg-white"
          >
            Start an assessment <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section
        className="mt-7 grid gap-4 sm:grid-cols-3"
        aria-label="Learning overview"
      >
        {[
          {
            label: "Learning paths",
            value: courses.length.toString().padStart(2, "0"),
            icon: BookOpenCheck,
            detail: "From web basics to MERN",
          },
          {
            label: "Practice questions",
            value: "700",
            icon: Target,
            detail: "500 MCQ · 200 theory",
          },
          {
            label: "Assessment time",
            value: "60 min",
            icon: Clock3,
            detail: "A focused timed session",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.label}
              className="rounded-3xl border border-ink/5 bg-white p-5 shadow-sm shadow-ink/5"
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-ink/55">{item.label}</p>
                <span className="grid size-10 place-items-center rounded-2xl bg-paper text-teal">
                  <Icon size={19} />
                </span>
              </div>
              <p className="mt-5 text-3xl font-bold">{item.value}</p>
              <p className="mt-1 text-xs text-ink/45">{item.detail}</p>
            </article>
          );
        })}
      </section>

      <section className="mt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-teal">Your curriculum</p>
            <h2 className="mt-1 text-3xl font-bold">
              Full-stack learning paths
            </h2>
          </div>
          <p className="text-sm text-ink/55">
            {courses.length} courses to explore
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course, index) => {
            const lesson = videoLessons.find(
              (item) => item.courseId === course.id,
            );
            return (
              <article
                key={course.id}
                className="flex min-h-64 flex-col rounded-3xl border border-ink/5 bg-white p-5 shadow-sm shadow-ink/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`grid size-11 place-items-center rounded-2xl ${courseColors[course.id]}`}
                  >
                    {course.id === "mern" ? (
                      <Code2 size={20} />
                    ) : (
                      <BookOpen size={20} />
                    )}
                  </span>
                  <span className="rounded-full bg-paper px-3 py-1 text-[11px] font-semibold text-ink/55">
                    {course.level}
                  </span>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-teal">
                  Path {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-xl font-bold">{course.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink/55">
                  {course.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-ink/5 pt-4">
                  <span className="text-xs text-ink/45">
                    {course.lessons} lessons
                  </span>
                  {lesson && (
                    <button
                      type="button"
                      onClick={() => {
                        chooseLesson(lesson.id);
                        document
                          .getElementById("tutorials")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:text-ink"
                    >
                      Explore <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="tutorials" className="mt-16 scroll-mt-8">
        <div className="mb-6">
          <p className="text-sm font-semibold text-teal">Watch and learn</p>
          <h2 className="mt-1 text-3xl font-bold">Video tutorials</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="overflow-hidden rounded-3xl bg-ink shadow-lg shadow-ink/10">
            <div className="relative aspect-video bg-ink">
              {videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                  title={activeLesson.title}
                  className="absolute inset-0 size-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
                  <span className="grid size-16 place-items-center rounded-3xl bg-white/10 text-sun">
                    <Play size={26} fill="currentColor" />
                  </span>
                  <p className="mt-5 text-xl font-bold">Your player is ready</p>
                </div>
              )}
            </div>
            <div className="p-5 text-white sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sun">
                    {activeCourse?.title}
                  </p>
                  <h3 className="mt-1 text-xl font-bold">
                    {activeLesson.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm text-white/55">
                  <Clock3 size={15} /> {activeLesson.duration}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-ink/5 bg-white p-5 shadow-sm shadow-ink/5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold">Tutorial library</h3>
              <CirclePlay size={19} className="text-teal" />
            </div>
            <div className="max-h-[440px] space-y-2 overflow-y-auto pr-1">
              {videoLessons.map((lesson) => {
                const course = courses.find(
                  (item) => item.id === lesson.courseId,
                );
                const isActive = lesson.id === activeLessonId;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => chooseLesson(lesson.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
                      isActive
                        ? "bg-teal/10 ring-1 ring-teal/20"
                        : "hover:bg-paper"
                    }`}
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                        courseColors[lesson.courseId]
                      }`}
                    >
                      <Play size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {lesson.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink/45">
                        {course?.title} · {lesson.duration}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      className={isActive ? "text-teal" : "text-ink/25"}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 flex flex-col justify-between gap-5 rounded-3xl border border-teal/10 bg-teal/5 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-sm font-semibold text-teal">Ready to practise?</p>
          <h2 className="mt-1 text-2xl font-bold">
            Put your knowledge to work
          </h2>
          <p className="mt-2 text-sm text-ink/55">
            Choose from 500 multiple-choice and 200 theory prompts.
          </p>
        </div>
        <Link
          to="/dashboard/assessments"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-white transition hover:bg-ink"
        >
          View assessments <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}
