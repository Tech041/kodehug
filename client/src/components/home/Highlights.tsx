import { reasons, services } from "../../data/content";
import Photo from "../ui/Photo";

export default function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <h2 className="mb-8 text-3xl font-bold md:text-4xl">What we do</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((s) => (
          <article
            key={s.title}
            className="relative overflow-hidden rounded-xl"
          >
            <Photo
              src={s.image}
              alt={s.title}
              className="h-96 w-full object-cover  cursor-pointer"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 p-6 pt-16 text-white/80">
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="text-sm text-white/80">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
      <h2 className="mb-8 mt-24 text-3xl font-bold md:text-4xl">
        Why work with us
      </h2>
      <div className="grid gap-5 md:grid-cols-3">
        {reasons.map((r) => (
          <div key={r.title} className="rounded-2xl bg-white p-7">
            <h3 className="mb-2 text-lg font-bold">{r.title}</h3>
            <p className="text-ink/70">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
