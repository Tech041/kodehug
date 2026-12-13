import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import React from "react";
import { useAuthStore } from "./store/useAuthStore";

const Home = React.lazy(() => import("./pages/Home"));
const Services = React.lazy(() => import("./pages/Services"));
const About = React.lazy(() => import("./pages/About"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
const DashboardPage = React.lazy(() =>
  import("./pages/Dashboard").then((module) => ({
    default: module.DashboardPage,
  })),
);
const AssessmentsPage = React.lazy(() =>
  import("./pages/Assessments").then((module) => ({
    default: module.AssessmentsPage,
  })),
);
const LoginPage = React.lazy(() =>
  import("./pages/Auth").then((module) => ({ default: module.LoginPage })),
);
const RegisterPage = React.lazy(() =>
  import("./pages/Auth").then((module) => ({ default: module.RegisterPage })),
);
const Layout = React.lazy(() => import("./components/layout/Layout"));

function RequireAuth() {
  const token = useAuthStore((state) => state.token);
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <React.Suspense
      fallback={
        <div className="px-6 py-16 text-center text-ink/60">Loading page…</div>
      }
    >
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFound />} />
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route
              path="/dashboard/assessments"
              element={<AssessmentsPage />}
            />
          </Route>
        </Route>
      </Routes>
    </React.Suspense>
  );
}
