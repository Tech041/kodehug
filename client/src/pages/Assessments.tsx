import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clipboard,
  Clock3,
  RotateCcw,
  Send,
  Timer,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { courses, mcqQuestions, theoryQuestions } from "../data/learningContent";
import { useAppStore } from "../store/useAppStore";

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function CodeSnippet({
  code,
  onCopy,
  notice,
}: {
  code: string;
  onCopy: (value: string) => void;
  notice: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#10231f] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-white/45">
          Starter code
        </span>
        <button
          type="button"
          onClick={() => onCopy(code)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
        >
          {notice === "Copied to clipboard." ? (
            <Check size={14} />
          ) : (
            <Clipboard size={14} />
          )}
          {notice === "Copied to clipboard." ? "Copied" : "Copy code"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-6">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function AssessmentsPage() {
  const {
    assessmentMode,
    assessmentIndex,
    assessmentAnswers,
    theoryResponses,
    remainingSeconds,
    assessmentComplete,
    setAssessmentMode,
    setAssessmentIndex,
    chooseAnswer,
    writeTheoryResponse,
    startAssessmentTimer,
    tickAssessmentTimer,
    completeAssessment,
    resetAssessment,
  } = useAppStore();
  const [copyNotice, setCopyNotice] = useState("");
  const questions =
    assessmentMode === "mcq" ? mcqQuestions : theoryQuestions;
  const mcqQuestion = mcqQuestions[assessmentIndex];
  const theoryQuestion = theoryQuestions[assessmentIndex];
  const currentQuestion =
    assessmentMode === "mcq" ? mcqQuestion : theoryQuestion;
  const currentCourse = courses.find(
    (course) => course.id === currentQuestion.courseId,
  );
  const answeredCount =
    assessmentMode === "mcq"
      ? Object.keys(assessmentAnswers).filter((id) => id.startsWith("mcq-"))
          .length
      : Object.entries(theoryResponses).filter(
          ([id, response]) => id.startsWith("theory-") && response.trim(),
        ).length;
  const correctCount = mcqQuestions.filter(
    (question) =>
      assessmentAnswers[question.id] !== undefined &&
      assessmentAnswers[question.id] === question.answer,
  ).length;

  useEffect(() => {
    startAssessmentTimer();
    const intervalId = window.setInterval(tickAssessmentTimer, 1000);
    return () => window.clearInterval(intervalId);
  }, [startAssessmentTimer, tickAssessmentTimer]);

  async function copyCode(code: string) {
    if (!navigator.clipboard?.writeText) {
      setCopyNotice("Clipboard access is unavailable. Select the code to copy it.");
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopyNotice("Copied to clipboard.");
    } catch {
      setCopyNotice("Could not copy. Select the code to copy it manually.");
    }
  }

  function changeMode(mode: "mcq" | "theory") {
    if (mode === assessmentMode) return;
    setCopyNotice("");
    setAssessmentMode(mode);
    startAssessmentTimer();
  }

  function restartAssessment() {
    setCopyNotice("");
    resetAssessment();
    startAssessmentTimer();
  }

  function moveToQuestion(index: number) {
    setAssessmentIndex(Math.max(0, Math.min(questions.length - 1, index)));
    setCopyNotice("");
  }

  const selectedAnswer = assessmentAnswers[currentQuestion.id];
  const isCorrect =
    assessmentMode === "mcq" &&
    selectedAnswer !== undefined &&
    selectedAnswer === mcqQuestion.answer;
  const timeIsLow = remainingSeconds <= 5 * 60;

  return (
    <div className="mx-auto max-w-5xl px-6 pb-20 pt-8 md:pt-12">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink/55 transition hover:text-teal"
      >
        <ArrowLeft size={16} /> Back to dashboard
      </Link>

      <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-teal">Practice room</p>
          <h1 className="mt-1 text-4xl font-bold">Assessments</h1>
          <p className="mt-3 max-w-xl leading-6 text-ink/55">
            Work through MERN stack questions, test your understanding, and copy
            starter code into VS Code to experiment.
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-3 self-start rounded-2xl px-5 py-3 sm:self-auto ${
            timeIsLow ? "bg-red-50 text-red-800" : "bg-white text-ink"
          }`}
          role="timer"
          aria-label={`Time remaining: ${formatTime(remainingSeconds)}`}
        >
          <Timer size={20} />
          <span>
            <span className="block text-[11px] font-semibold uppercase tracking-wider opacity-60">
              Time left
            </span>
            <span className="text-xl font-bold tabular-nums">
              {formatTime(remainingSeconds)}
            </span>
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/5 bg-white p-3 shadow-sm shadow-ink/5">
        <div className="flex gap-2" aria-label="Assessment type">
          <button
            type="button"
            onClick={() => changeMode("mcq")}
            aria-pressed={assessmentMode === "mcq"}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              assessmentMode === "mcq"
                ? "bg-ink text-white"
                : "text-ink/55 hover:bg-paper"
            }`}
          >
            Multiple choice <span className="ml-1 opacity-65">500</span>
          </button>
          <button
            type="button"
            onClick={() => changeMode("theory")}
            aria-pressed={assessmentMode === "theory"}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              assessmentMode === "theory"
                ? "bg-ink text-white"
                : "text-ink/55 hover:bg-paper"
            }`}
          >
            Theory <span className="ml-1 opacity-65">200</span>
          </button>
        </div>
        <button
          type="button"
          onClick={restartAssessment}
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink/55 transition hover:bg-paper hover:text-ink"
        >
          <RotateCcw size={15} /> Restart timer
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-ink/55">
        <p>
          Question{" "}
          <span className="font-bold text-ink">{assessmentIndex + 1}</span> of{" "}
          {questions.length}
          {currentCourse && (
            <span className="ml-2 rounded-full bg-teal/10 px-2.5 py-1 text-xs font-semibold text-teal">
              {currentCourse.title}
            </span>
          )}
        </p>
        <p className="inline-flex items-center gap-1.5">
          <Clock3 size={15} />
          {answeredCount} {assessmentMode === "mcq" ? "answered" : "responses"}
        </p>
      </div>

      {assessmentComplete ? (
        <section className="mt-5 rounded-3xl border border-ink/5 bg-white p-7 shadow-sm sm:p-10">
          <div className="grid size-14 place-items-center rounded-2xl bg-teal/10 text-teal">
            <Check size={25} />
          </div>
          <h2 className="mt-5 text-3xl font-bold">
            {remainingSeconds === 0 ? "Time is up" : "Assessment complete"}
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-ink/60">
            {assessmentMode === "mcq"
              ? `You answered ${answeredCount} questions and got ${correctCount} correct.`
              : `You wrote responses for ${answeredCount} theory prompts.`}{" "}
            Your practice is saved for this session.
          </p>
          <button
            type="button"
            onClick={restartAssessment}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-3 font-semibold text-white transition hover:bg-ink"
          >
            Try again <RotateCcw size={16} />
          </button>
        </section>
      ) : (
        <section className="mt-5 rounded-3xl border border-ink/5 bg-white p-5 shadow-sm shadow-ink/5 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                {assessmentMode === "mcq" ? "Multiple choice" : "Theory prompt"}
              </span>
              <h2 className="mt-2 text-xl font-bold leading-8 sm:text-2xl">
                {assessmentMode === "mcq"
                  ? mcqQuestion.question
                  : theoryQuestion.prompt}
              </h2>
            </div>
            <span className="shrink-0 rounded-xl bg-paper px-3 py-2 text-xs font-semibold text-ink/50">
              #{String(currentQuestion.number).padStart(3, "0")}
            </span>
          </div>

          {assessmentMode === "mcq" ? (
            <div className="space-y-5">
              <CodeSnippet
                code={mcqQuestion.code}
                onCopy={copyCode}
                notice={copyNotice}
              />
              <div className="space-y-3">
                {mcqQuestion.choices.map((choice, index) => {
                  const isSelected = selectedAnswer === index;
                  const showAnswer = selectedAnswer !== undefined;
                  const isAnswer = index === mcqQuestion.answer;
                  const optionStyle = showAnswer && isAnswer
                    ? "border-teal bg-teal/5 text-teal"
                    : isSelected
                      ? "border-ink bg-paper text-ink"
                      : "border-ink/10 hover:border-teal/40 hover:bg-paper/70";
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => chooseAnswer(mcqQuestion.id, index)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${optionStyle}`}
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white text-xs font-bold shadow-sm">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1 text-sm font-medium leading-6">
                        {choice}
                      </span>
                      {showAnswer && isAnswer && <Check size={18} />}
                    </button>
                  );
                })}
              </div>
              {selectedAnswer !== undefined && (
                <p
                  role="status"
                  className={`rounded-2xl p-4 text-sm leading-6 ${
                    isCorrect
                      ? "bg-teal/10 text-teal"
                      : "bg-sun/15 text-ink/80"
                  }`}
                >
                  <span className="font-bold">
                    {isCorrect ? "Correct. " : "Not quite. "}
                  </span>
                  {mcqQuestion.explanation}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-2xl bg-paper p-4 text-sm leading-6 text-ink/60">
                Plan your answer, explain your trade-offs, and use the starter
                code to demonstrate your approach.
              </div>
              <CodeSnippet
                code={theoryQuestion.starterCode}
                onCopy={copyCode}
                notice={copyNotice}
              />
              <div>
                <label
                  htmlFor={`response-${theoryQuestion.id}`}
                  className="mb-2 block text-sm font-semibold"
                >
                  Your response
                </label>
                <textarea
                  id={`response-${theoryQuestion.id}`}
                  value={theoryResponses[theoryQuestion.id] ?? ""}
                  onChange={(event) =>
                    writeTheoryResponse(
                      theoryQuestion.id,
                      event.target.value,
                    )
                  }
                  rows={7}
                  placeholder="Write your explanation or solution here..."
                  className="w-full resize-y rounded-2xl border border-ink/10 bg-white p-4 text-sm leading-6 outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
                />
              </div>
            </div>
          )}

          {copyNotice && (
            <p role="status" className="mt-3 text-sm text-teal">
              {copyNotice}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/5 pt-5">
            <button
              type="button"
              onClick={() => moveToQuestion(assessmentIndex - 1)}
              disabled={assessmentIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-ink/10 px-4 py-2.5 text-sm font-semibold transition hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={16} /> Previous
            </button>
            {assessmentIndex === questions.length - 1 ? (
              <button
                type="button"
                onClick={completeAssessment}
                className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
              >
                Finish assessment <Send size={15} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => moveToQuestion(assessmentIndex + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal"
              >
                Next question <ArrowRight size={16} />
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
