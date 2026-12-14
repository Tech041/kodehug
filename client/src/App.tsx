import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import React from "react";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAuthStore } from "./store/useAuthStore";
import { verifyAuthToken } from "./service/auth.service";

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
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setAuth = useAuthStore((state) => state.setAuth);
  const verification = useQuery({
    queryKey: ["auth", "verify", token],
    queryFn: verifyAuthToken,
    enabled: Boolean(token),
    retry: false,
    refetchOnMount: "always",
  });
  const unauthorized =
    verification.isError &&
    axios.isAxiosError(verification.error) &&
    verification.error.response?.status === 401;

  useEffect(() => {
    if (unauthorized) {
      clearAuth();
    }
  }, [clearAuth, unauthorized]);

  useEffect(() => {
    if (token && verification.data) {
      setAuth({ ...verification.data.user, token });
    }
  }, [setAuth, token, verification.data]);

  if (!token || unauthorized) {
    return <Navigate to="/login" replace />;
  }

  if (verification.isPending || verification.isFetching) {
    return (
      <div role="status" className="px-6 py-16 text-center text-ink/60">
        Verifying your session…
      </div>
    );
  }

  if (verification.isError) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center">
        <p role="alert" className="text-ink/70">
          We couldn’t verify your session. Your dashboard is unavailable until
          the server can be reached.
        </p>
        <button
          type="button"
          onClick={() => void verification.refetch()}
          className="mt-5 rounded-full bg-teal px-5 py-2.5 font-semibold text-white transition hover:bg-ink"
        >
          Try again
        </button>
      </div>
    );
  }

  return verification.isSuccess ? <Outlet /> : null;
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
