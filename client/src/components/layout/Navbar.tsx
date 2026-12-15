import { Link } from "react-router-dom";
import { brand } from "../../data/content";
import { Menu, X } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";
import { useAuthStore } from "../../store/useAuthStore";
import { logoutUser } from "../../service/auth.service";
import { toast } from "sonner";

export default function Navbar() {
  const { menuOpen, toggleMenu, closeMenu } = useAppStore();
  const { username, token, role, clearAuth } = useAuthStore();
  const dashboardPath = role === "admin" ? "/admin" : "/dashboard";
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
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav
        className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8`}
      >
        <Link to="/about" onClick={closeMenu}>
          About
        </Link>
        <Link to="/services" onClick={closeMenu}>
          Services
        </Link>
        {role && (
          <Link to={dashboardPath} onClick={closeMenu}>
            {role === "admin" ? "Admin dashboard" : "Dashboard"}
          </Link>
        )}
        {token ? (
          <button
            type="button"
            onClick={() => {
              void logoutUser()
                .catch((data) => toast.success(data?.message))
                .finally(clearAuth);
              closeMenu();
            }}
            className="text-left"
          >
            Log out {username ? `(${username})` : ""}
          </button>
        ) : (
          <Link to="/login" onClick={closeMenu}>
            Log in
          </Link>
        )}
        <a
          href="/#contact"
          onClick={closeMenu}
          className="rounded-full bg-ink px-5 py-2 text-center text-white"
        >
          Contact Us
        </a>
      </nav>
    </header>
  );
}
