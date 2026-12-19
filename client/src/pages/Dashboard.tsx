import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Clipboard,
  Clock3,
  Code2,
  Play,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { courses, videoLessons } from "../data/learningContent";
import {
  lessonCount,
  lessons,
  lessonTopics,
  type LessonTopicId,
} from "../data/lessons";
import { useLessonStore } from "../store/useLessonStore";
import { useAuthStore } from "../store/useAuthStore";
import { getYouTubeVideoId } from "../utils/youtube";
import { toast } from "sonner";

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
  const role = useAuthStore((state) => state.role);
  const isApproved = useAuthStore((state) => state.isApproved);
  const hasDashboardAccess = role === "admin" || isApproved;
  const completedLessonIds = useLessonStore(
    (state) => state.completedLessonIds,
  );
  const completeLesson = useLessonStore((state) => state.completeLesson);
  const [activeLessonId, setActiveLessonId] = useState(videoLessons[0].id);
  const [selectedCodeLessonId, setSelectedCodeLessonId] = useState(
    lessons[0].id,
  );
  const [lessonTopicFilter, setLessonTopicFilter] = useState<
    LessonTopicId | "all"
  >("all");
  const [lessonSearch, setLessonSearch] = useState("");
  const [lessonPage, setLessonPage] = useState(1);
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

  const matchingLessons = lessons.filter((lesson) => {
    const matchesTopic =
      lessonTopicFilter === "all" || lesson.topicId === lessonTopicFilter;
    const query = lessonSearch.trim().toLowerCase();
    const matchesSearch =
      !query ||
      `${lesson.title} ${lesson.definition} ${lesson.explanation} ${lesson.objective} ${lesson.challenge}`
        .toLowerCase()
        .includes(query);
    return matchesTopic && matchesSearch;
  });
  const lessonsPerPage = 8;
  const pageCount = Math.max(
    1,
    Math.ceil(matchingLessons.length / lessonsPerPage),
  );
  const currentLessonPage = Math.min(lessonPage, pageCount);
  const visibleLessons = matchingLessons.slice(
    (currentLessonPage - 1) * lessonsPerPage,
    currentLessonPage * lessonsPerPage,
  );
  const selectedCodeLesson =
    visibleLessons.find((lesson) => lesson.id === selectedCodeLessonId) ??
    visibleLessons[0];

  async function copyLessonCode() {
    if (!selectedCodeLesson) return;
    try {
      await navigator.clipboard.writeText(selectedCodeLesson.code);
      toast.success("Code snippet copied.");
    } catch {
      toast.error("Could not copy the snippet. Please try again.");
    }
  }

  return (
    <div className="relative isolate min-h-screen">
      <div
        inert={!hasDashboardAccess}
        aria-hidden={!hasDashboardAccess}
        className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:pt-12"
      >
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
                  <p className="text-sm font-medium text-ink/55">
                    {item.label}
                  </p>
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

        <section id="code-lessons" className="mt-16 scroll-mt-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-teal">
                Your stack, explained
              </p>
              <h2 className="mt-1 text-3xl font-bold">Developer study notes</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/55">
                Work through {lessonCount.toLocaleString()} guided notes across
                HTML, CSS, Tailwind, JavaScript, TypeScript, React, Node.js,
                Express, MongoDB, Mongoose, and MERN. Each note starts with a
                plain-language definition, then explains a code example and
                gives you a short practice prompt.
              </p>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm shadow-ink/5">
              <span className="font-bold text-teal">
                {completedLessonIds.length}
              </span>{" "}
              <span className="text-ink/55">of {lessonCount} completed</span>
            </div>
          </div>

          <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="relative block">
              <Search
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
              />
              <input
                type="search"
                value={lessonSearch}
                onChange={(event) => {
                  setLessonSearch(event.currentTarget.value);
                  setLessonPage(1);
                }}
                placeholder="Search notes, concepts, or code"
                aria-label="Search code lessons"
                className="w-full rounded-2xl border border-ink/10 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              />
            </label>
            <label className="sr-only" htmlFor="lesson-topic">
              Filter lessons by topic
            </label>
            <select
              id="lesson-topic"
              value={lessonTopicFilter}
              onChange={(event) => {
                const topic = lessonTopics.find(
                  (item) => item.id === event.currentTarget.value,
                );
                setLessonTopicFilter(topic?.id ?? "all");
                setLessonPage(1);
              }}
              className="rounded-2xl border border-ink/10 bg-white px-4 py-3 outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
            >
              <option value="all">All topics</option>
              {lessonTopics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title} ({topic.lessonCount})
                </option>
              ))}
            </select>
          </div>

          {selectedCodeLesson ? (
            <article className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm shadow-ink/5">
              <div className="grid min-w-0 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                <div className="min-w-0 p-5 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                      {
                        lessonTopics.find(
                          (topic) => topic.id === selectedCodeLesson.topicId,
                        )?.title
                      }
                    </span>
                    <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink/55">
                      {selectedCodeLesson.level}
                    </span>
                    <span className="text-xs text-ink/45">
                      {selectedCodeLesson.duration}
                    </span>
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-teal">
                    Study note {String(selectedCodeLesson.number).padStart(4, "0")}{" "}
                    / {lessonCount.toLocaleString()}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">
                    {selectedCodeLesson.title}
                  </h3>
                  <blockquote className="mt-5 rounded-2xl border-l-4 border-teal bg-teal/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      Definition
                    </p>
                    <p className="mt-2 leading-7 text-ink/75">
                      {selectedCodeLesson.definition}
                    </p>
                  </blockquote>
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      Example guide
                    </p>
                    <p className="mt-2 leading-7 text-ink/65">
                      {selectedCodeLesson.explanation}
                    </p>
                  </div>
                  <div className="mt-4 rounded-2xl border border-ink/10 bg-paper/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      What you’ll learn
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink/70">
                      {selectedCodeLesson.objective}
                    </p>
                  </div>
                  <div className="mt-4 rounded-2xl bg-paper p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      Practice this
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink/70">
                      {selectedCodeLesson.challenge}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={completedLessonIds.includes(
                      selectedCodeLesson.id,
                    )}
                    onClick={() => completeLesson(selectedCodeLesson.id)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink disabled:cursor-default disabled:bg-teal/15 disabled:text-teal"
                  >
                    <Check size={16} />
                    {completedLessonIds.includes(selectedCodeLesson.id)
                      ? "Lesson completed"
                      : "Mark as complete"}
                  </button>
                </div>
                <div className="min-w-0 bg-ink p-5 text-white sm:p-6">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/55">
                      Code example · {selectedCodeLesson.language}
                    </span>
                    <button
                      type="button"
                      onClick={copyLessonCode}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      <Clipboard size={14} />
                      Copy code
                    </button>
                  </div>
                  <pre className="max-h-[28rem] max-w-full overflow-auto whitespace-pre rounded-2xl bg-black/20 p-4 text-xs leading-6 text-teal-50 sm:p-5">
                    <code>{selectedCodeLesson.code}</code>
                  </pre>
                </div>
              </div>
            </article>
          ) : (
            <div className="rounded-3xl border border-dashed border-ink/15 bg-white p-8 text-center text-sm text-ink/55">
              No lessons match that search. Try another topic or keyword.
            </div>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleLessons.map((lesson) => {
              const isSelected = lesson.id === selectedCodeLesson?.id;
              const isComplete = completedLessonIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCodeLessonId(lesson.id)}
                  className={`min-h-36 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-teal/30 bg-teal/5 ring-1 ring-teal/15"
                      : "border-ink/5 bg-white hover:border-teal/20 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-teal">
                      {String(lesson.number).padStart(4, "0")} · {lesson.level}
                    </span>
                    {isComplete && <Check size={15} className="text-teal" />}
                  </div>
                  <span className="mt-3 block text-sm font-bold leading-5">
                    {lesson.title}
                  </span>
                  <span className="mt-2 block text-xs text-ink/45">
                    {lesson.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {matchingLessons.length > 0 && (
            <div className="mt-5 flex items-center justify-between">
              <p className="text-xs text-ink/45">
                Showing notes {(currentLessonPage - 1) * lessonsPerPage + 1}–
                {Math.min(
                  currentLessonPage * lessonsPerPage,
                  matchingLessons.length,
                )}{" "}
                of {matchingLessons.length} lessons
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous lesson page"
                  disabled={currentLessonPage === 1}
                  onClick={() => setLessonPage((page) => Math.max(1, page - 1))}
                  className="grid size-9 place-items-center rounded-full border border-ink/10 bg-white text-ink transition hover:border-teal disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <span className="min-w-16 text-center text-xs font-semibold text-ink/55">
                  {currentLessonPage} / {pageCount}
                </span>
                <button
                  type="button"
                  aria-label="Next lesson page"
                  disabled={currentLessonPage === pageCount}
                  onClick={() =>
                    setLessonPage((page) => Math.min(pageCount, page + 1))
                  }
                  className="grid size-9 place-items-center rounded-full border border-ink/10 bg-white text-ink transition hover:border-teal disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>

        <section id="tutorials" className="mt-16 scroll-mt-8">
          <div className="mb-6">
            <p className="text-sm font-semibold text-teal">Watch and learn</p>
            <h2 className="mt-1 text-3xl font-bold">Video tutorials</h2>
          </div>
          <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
            <div className="min-w-0 overflow-hidden rounded-3xl bg-ink shadow-lg shadow-ink/10">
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
                    <p className="mt-5 text-xl font-bold">
                      Your player is ready
                    </p>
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

            <div className="min-w-0 rounded-3xl border border-ink/5 bg-white p-5 shadow-sm shadow-ink/5">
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
            <p className="text-sm font-semibold text-teal">
              Ready to practise?
            </p>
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
      {!hasDashboardAccess && (
        <div className="absolute inset-0 z-30 flex items-start justify-center bg-black/50 px-6 pt-36 text-center">
          <div
            role="alert"
            aria-live="polite"
            className="max-w-lg rounded-3xl border border-white/80 bg-white/90 p-8 shadow-xl shadow-ink/10"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              Account pending
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Awaiting approval by an admin
            </h2>
            <p className="mt-3 leading-6 text-ink/60">
              Your learning dashboard is ready. You’ll be able to use it as soon
              as an administrator approves your account.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
