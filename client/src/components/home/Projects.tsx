import { projects } from "../../data/content";
import Photo from "../ui/Photo";
import { useRef, useState } from "react";

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToProject = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;

    if (track && card) {
      track.scrollTo({
        left:
          track.scrollLeft +
          card.getBoundingClientRect().left -
          track.getBoundingClientRect().left,
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };

  const showPrevious = () => {
    const index = activeIndex === 0 ? projects.length - 1 : activeIndex - 1;
    scrollToProject(index);
  };

  const showNext = () => {
    const index = activeIndex === projects.length - 1 ? 0 : activeIndex + 1;
    scrollToProject(index);
  };

  const updateActiveIndex = () => {
    const track = trackRef.current;
    if (!track) return;

    const trackLeft = track.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      const distance = Math.abs(
        (child as HTMLElement).getBoundingClientRect().left - trackLeft,
      );
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  return (
    <section className="mx-auto mt-20 max-w-6xl px-6" aria-label="Projects">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold md:text-4xl">Featured projects</h2>
        <div className="flex gap-2" aria-label="Project slider controls">
          <button
            type="button"
            onClick={showPrevious}
            className="grid size-11 place-items-center rounded-full border border-ink/20 bg-white text-xl transition hover:border-teal hover:text-teal"
            aria-label="Previous project"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={showNext}
            className="grid size-11 place-items-center rounded-full border border-ink/20 bg-white text-xl transition hover:border-teal hover:text-teal"
            aria-label="Next project"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={updateActiveIndex}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") showPrevious();
          if (event.key === "ArrowRight") showNext();
        }}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-live="polite"
      >
        {projects.map((project) => (
          <figure
            key={project.name}
            className="w-[82vw] max-w-80 shrink-0 snap-start"
          >
            <Photo
              src={project.image}
              alt={project.name}
              className="h-72 w-full rounded-xl object-contain  cursor-pointer"
            />
            <figcaption className="mt-3">
              <p className="font-semibold">{project.name}</p>
              <p className="text-xs text-ink/50">{project.description}</p>
              <p className="mt-2 text-sm text-ink/70">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Project
                </a>
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div
        className="mt-2 flex justify-center gap-2"
        aria-label="Choose project"
      >
        {projects.map((project, index) => (
          <button
            key={project.name}
            type="button"
            onClick={() => scrollToProject(index)}
            className={`h-2 rounded-full transition-all ${
              index === activeIndex ? "w-7 bg-teal" : "w-2 bg-ink/25"
            }`}
            aria-label={`Show ${project.name}`}
            aria-current={index === activeIndex ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
