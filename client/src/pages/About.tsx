import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  HeartHandshake,
  Laptop2,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router-dom";
import { brand } from "../data/content";
import Photo from "../components/ui/Photo";

const commitments = [
  {
    icon: GraduationCap,
    eyebrow: "Learn by doing",
    title: "A place to learn and practise",
    description:
      "Kodehug helps students build practical software skills through guided learning, hands-on practice, and projects that make concepts stick.",
  },
  {
    icon: Laptop2,
    eyebrow: "Built with care",
    title: "Websites for real people",
    description:
      "We design and build responsive websites for individuals and companies, shaped around their goals, their customers, and the way they work.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "The right people",
    title: "Talent for growing teams",
    description:
      "We help companies acquire and manage capable technology talent, connecting the right people with meaningful work and ongoing support.",
  },
];

export default function About() {
  

  return (
    <div className="overflow-hidden">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-24 -top-32 size-96 rounded-full bg-teal/40 blur-3xl" />
          <div className="absolute -bottom-48 left-1/3 size-96 rounded-full bg-sun/15 blur-3xl" />
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80">
              <Sparkles size={16} className="text-sun" />A little about {brand}
            </span>
            <h1 className="mt-7 text-4xl font-bold leading-tight sm:text-6xl">
              Technology should open doors.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              We help people learn to build for the web, help companies find and
              manage great talent, and turn good ideas into thoughtful websites
              and digital products.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3 font-semibold text-ink transition hover:bg-white"
              >
                Explore what we do <ArrowRight size={17} />
              </Link>
              <a
                href="/#contact"
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-sun/50" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-linear-to-br from-teal to-ink">
              <div className="absolute inset-0 grid place-items-center text-center text-white">
                <div>
                  <Stethoscope className="mx-auto size-12 text-sun" />
                  <p className="mt-4 font-display text-xl font-bold">
                    Founder portrait
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    Add your photo at
                  </p>
                  <code className="mt-2 inline-block rounded-lg bg-black/20 px-3 py-1 text-xs text-white/80">
                    public/images/founder.jpg
                  </code>
                </div>
              </div>
              <Photo
                className="absolute inset-0 size-full object-cover"
                alt="Founder of Kodehug"
                src="/images/founder.png"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white px-5 py-3 shadow-lg shadow-ink/10 sm:-right-8">
              <p className="text-sm font-bold">Pharmacist</p>
              <p className="text-xs text-ink/55">and software engineer</p>
            </div>
          </div>

          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
              The person behind the platform
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Different fields. One love for solving problems.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-ink/65">
              <p>
                I&apos;m a pharmacist and software engineer. My path across
                healthcare and technology has taught me to stay curious, think
                carefully, and build things that are genuinely useful to people.
              </p>
              <p>
                Over the years, I&apos;ve tutored students, worked with
                startups, and contributed as a contract software engineer to
                financial institutions, including Union Bank of Nigeria. Those
                experiences showed me how much can change when people have the
                right skills, support, and opportunity.
              </p>
              <p>
                That&apos;s why I built {brand}: to give students a place to
                learn and practise, while helping businesses build digital
                products and find the talent to move their work forward.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {[
                { icon: Stethoscope, label: "Pharmacist" },
                { icon: Code2, label: "Software engineer" },
                { icon: GraduationCap, label: "Tutor & mentor" },
                { icon: BriefcaseBusiness, label: "Builder for business" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink/70 shadow-sm shadow-ink/5"
                >
                  <Icon size={15} className="text-teal" />
                  {label}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
              What we&apos;re here to do
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Learn, build, and grow together.
            </h2>
            <p className="mt-3 leading-7 text-ink/60">
              {brand} brings practical learning and technology services
              together, so people and businesses can make their next idea real.
            </p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {commitments.map(({ icon: Icon, eyebrow, title, description }) => (
              <article
                key={title}
                className="rounded-3xl border border-ink/5 bg-paper p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-teal/10 text-teal">
                  <Icon size={22} />
                </span>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-teal">
                  {eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/60">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-teal p-7 text-white sm:p-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/65">
              Your next step starts here
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Let&apos;s make something meaningful.
            </h2>
            <p className="mt-3 leading-6 text-white/75">
              Whether you want to learn, build a website, or grow your team,
              we&apos;d love to hear what you have in mind.
            </p>
          </div>
          <a
            href="/#contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sun px-6 py-3 font-semibold text-ink transition hover:bg-white"
          >
            Start a conversation <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </div>
  );
}
