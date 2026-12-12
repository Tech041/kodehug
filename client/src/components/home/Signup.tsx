import { useState, type FormEvent } from "react";
import { subscribe } from "../../utils/api";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      await subscribe(email);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto mt-24 max-w-4xl px-6">
      <div className="rounded-3xl bg-teal p-8 text-white md:p-14">
        <h2 className="text-3xl font-bold">Tell me where to reach you</h2>
        <p className="mt-2 text-white/80">
          I’ll reply about your project or tutoring.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
            placeholder="you@example.com"
            className="flex-1 rounded-full bg-white px-5 py-3 text-ink"
          />
          <button
            disabled={status === "sending"}
            className="rounded-full bg-sun px-7 py-3 font-semibold text-ink"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </button>
        </form>
        <p role="status" className="mt-3 text-sm">
          {status === "done" && "Sent. I’ll be in touch."}
          {status === "error" && "That didn’t send. Please try again."}
        </p>
      </div>
    </section>
  );
}
