import { Link } from "react-router-dom";
import { brand } from "../../data/content";
import { useAppStore } from "../../store/useAppStore";

export default function Navbar() {
  const { menuOpen, toggleMenu, closeMenu } = useAppStore();
  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
      <Link
        to="/"
        onClick={closeMenu}
        className="font-display text-xl font-bold"
      >
        {brand}
      </Link>
      <button
        onClick={toggleMenu}
        aria-expanded={menuOpen}
        className="md:hidden"
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav
        className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8`}
      >
        <Link to="/services" onClick={closeMenu}>
          Services
        </Link>
        <a
          href="/#contact"
          onClick={closeMenu}
          className="rounded-full bg-ink px-5 py-2 text-center text-white"
        >
          Work with me
        </a>
      </nav>
    </header>
  );
}
