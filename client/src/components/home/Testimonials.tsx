import { testimonials } from "../../data/content";
import Photo from "../ui/Photo";

// One half must be wider than the screen
const half = [...testimonials, ...testimonials, ...testimonials];
// Two identical halves make the loop seamless
const track = [...half, ...half];

export default function Testimonials() {
  return (
    <section className="mt-20 overflow-hidden" aria-label="Testimonials">
      <div className="flex w-max animate-slide will-change-transform motion-reduce:animate-none">
        {track.map((t, i) => (
          <figure
            key={i}
            aria-hidden={i >= testimonials.length}
            className="w-64 shrink-0 pr-5"
          >
            <Photo
              src={t.image}
              alt={t.name}
              className="h-72 w-full rounded-2xl"
            />
            <figcaption className="mt-3">
              <p className="font-semibold">{t.name}</p>
              <p className="text-xs text-ink/50">{t.role}</p>
              <p className="mt-2 text-sm text-ink/70">“{t.quote}”</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
