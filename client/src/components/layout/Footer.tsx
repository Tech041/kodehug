import { brand } from "../../data/content";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink px-6 py-12 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-display text-xl text-white">{brand}</p>
        <p>Web services and tutoring, delivered remotely.</p>
        <p>
          © {new Date().getFullYear()} {brand}
        </p>
      </div>
    </footer>
  );
}
