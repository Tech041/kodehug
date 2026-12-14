import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import React from "react";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAuthStore } from "./store/useAuthStore";
import {
  type RefreshAuthResponse,
  verifyAuthToken,
} from "./service/auth.service";
import apiRequest from "./utils/apiRequest";

const Home = React.lazy(() => import("./pages/Home"));
const Services = React.lazy(() => import("./pages/Services"));
const About = React.lazy(() => import("./pages/About"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
const DashboardPage = React.lazy(() =>
  import("./pages/Dashboard").then((module) => ({
    default: module.DashboardPage,
  })),
);
const AdminDashboardPage = React.lazy(() =>
  import("./pages/AdminDashboard").then((module) => ({
    default: module.AdminDashboardPage,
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
  const id = useAuthStore((state) => state.id);
  const role = useAuthStore((state) => state.role);
  const isApproved = useAuthStore((state) => state.isApproved);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setProfile = useAuthStore((state) => state.setProfile);
  const verification = useQuery({
    queryKey: ["auth", "verify", token],
    queryFn: verifyAuthToken,
    enabled: Boolean(token),
    retry: false,
    refetchOnMount: "always",
    refetchInterval: (query) => {
      const user = query.state.data?.user;
      return user && (user.role === "admin" || user.isApproved)
        ? false
        : 10_000;
    },
  });
  const unauthorized =
    verification.isError &&
    axios.isAxiosError(verification.error) &&
    verification.error.response?.status === 401;
  const verifiedUser = verification.data?.user;
  const authIsSynchronized = Boolean(
    verifiedUser &&
    verifiedUser.id === id &&
    verifiedUser.role === role &&
    verifiedUser.isApproved === isApproved,
  );

  useEffect(() => {
    if (unauthorized) {
      clearAuth();
    }
  }, [clearAuth, unauthorized]);

  useEffect(() => {
    if (token && verification.data) {
      setProfile(verification.data.user);
    }
  }, [setProfile, token, verification.data]);

  if (!token || unauthorized) {
    return <Navigate to="/login" replace />;
  }

  if (
    verification.isPending ||
    verification.isFetching ||
    !authIsSynchronized
  ) {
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

function DashboardRouter() {
  const role = useAuthStore((state) => state.role);
  return role === "admin" ? <AdminDashboardPage /> : <DashboardPage />;
}

function StudentDashboardRoute() {
  const token = useAuthStore((state) => state.token);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setProfile = useAuthStore((state) => state.setProfile);
  const verification = useQuery({
    queryKey: ["auth", "verify", token],
    queryFn: verifyAuthToken,
    enabled: Boolean(token),
    retry: false,
    refetchInterval: (query) => {
      const user = query.state.data?.user;
      return user && (user.role === "admin" || user.isApproved)
        ? false
        : 10_000;
    },
  });
  const unauthorized =
    verification.isError &&
    axios.isAxiosError(verification.error) &&
    verification.error.response?.status === 401;

  useEffect(() => {
    if (token && verification.data) {
      setProfile(verification.data.user);
    }
  }, [setProfile, token, verification.data]);

  useEffect(() => {
    if (unauthorized) clearAuth();
  }, [clearAuth, unauthorized]);

  if (!token || unauthorized) {
    return <Navigate to="/login" replace />;
  }

  return <DashboardRouter />;
}

function AdminDashboardRoute() {
  const token = useAuthStore((state) => state.token);
  return token ? <AdminDashboardPage /> : <Navigate to="/login" replace />;
}

// function RequireApproval() {
//   const role = useAuthStore((state) => state.role);
//   const isApproved = useAuthStore((state) => state.isApproved);
//   return role === "admin" || isApproved ? (
//     <Outlet />
//   ) : (
//     <Navigate to="/dashboard" replace />
//   );
// }

function AppRoutes() {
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
          <Route path="/admin" element={<AdminDashboardRoute />} />
          <Route path="/dashboard" element={<StudentDashboardRoute />} />
          <Route path="*" element={<NotFound />} />
          <Route element={<RequireAuth />}>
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

export default function App() {
  const token = useAuthStore((state) => state.token);
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const [restored, setRestored] = useState(!refreshToken || Boolean(token));
  const restorePromise = useRef<Promise<void> | null>(null);

  useEffect(() => {
    if (!refreshToken || token) {
      return;
    }

    if (!restorePromise.current) {
      restorePromise.current = apiRequest
        .post<RefreshAuthResponse>("/auth/refresh")
        .then(({ data }) =>
          setAuth({
            ...data.user,
            token: data.token,
            refreshToken: data.refreshToken,
          }),
        )
        .catch(() => clearAuth())
        .finally(() => setRestored(true));
    }
  }, [clearAuth, refreshToken, setAuth, token]);

  if (!restored) {
    return (
      <div role="status" className="px-6 py-16 text-center text-ink/60">
        Restoring your session…
      </div>
    );
  }

  return <AppRoutes />;
}
