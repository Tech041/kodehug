import { Outlet } from "react-router-dom";
import { useAppStore } from "../../store/useAppStore";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  const { bannerOpen, closeBanner } = useAppStore();
  return (
    <>
      {bannerOpen && (
        <div className="sticky top-0 z-10 flex justify-between gap-4 bg-sun px-6 py-2 text-sm font-medium">
          <p>New tutoring slots are open this month.</p>
          <button onClick={closeBanner} aria-label="Dismiss announcement">
            ✕
          </button>
        </div>
      )}
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
