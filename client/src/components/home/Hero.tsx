import { skills, stats } from "../../data/content";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <h1 className="text-5xl font-bold leading-none md:text-7xl">
          We build for the web, and teach you how.
        </h1>
        <div>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm"
              >
                {s}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-teal px-7 py-3 font-semibold text-white hover:bg-ink"
          >
            Start a project
          </a>
        </div>
      </div>
      <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="font-display text-3xl font-bold">{s.value}</dt>
            <dd className="text-sm text-ink/60">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
