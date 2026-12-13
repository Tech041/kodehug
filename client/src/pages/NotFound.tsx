import { ArrowLeft, ArrowRight, Compass, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto flex min-h-[65vh] max-w-6xl items-center px-6 py-16">
      <div className="relative w-full overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-white sm:px-12 sm:py-16">
        <div className="absolute -right-20 -top-24 size-80 rounded-full bg-teal/40 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 size-80 rounded-full bg-sun/15 blur-3xl" />
        <div className="relative mx-auto max-w-xl text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/10 text-sun">
            <Compass size={30} />
          </span>
          <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-sun">
            404 · Page not found
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Looks like you took a wrong turn.
          </h1>
          <p className="mx-auto mt-4 max-w-md leading-7 text-white/65">
            The page may have moved, or the link might be out of date. Let’s
            get you back to something useful.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3 font-semibold text-ink transition hover:bg-white"
            >
              <Home size={17} /> Go home
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              <ArrowLeft size={17} /> Go back
            </button>
          </div>
          <Link
            to="/services"
            className="mt-7 inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
          >
            Explore our services <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
