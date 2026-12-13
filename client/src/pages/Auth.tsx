import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Code2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { brand } from "../data/content";
import { loginSchema, registerSchema } from "../schema/auth.schema";
import { useAuthStore } from "../store/useAuthStore";
import { loginUser, registerUser } from "../service/auth.service";

type LoginFields = z.infer<typeof loginSchema>;
type RegisterFields = z.infer<typeof registerSchema>;

function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10 md:py-16">
      <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-ink/5 lg:grid-cols-[1fr_0.9fr]">
        <aside className="relative hidden min-h-[620px] flex-col overflow-hidden bg-ink p-12 text-white lg:flex">
          <div className="absolute -right-20 -top-20 size-80 rounded-full bg-teal/50 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 size-80 rounded-full bg-sun/20 blur-3xl" />
          <Link
            to="/"
            className="relative flex items-center gap-3 font-display text-xl font-bold"
          >
            <span className="grid size-11 place-items-center rounded-2xl bg-white/10">
              <Code2 />
            </span>
            {brand}
          </Link>
          <div className="relative my-auto max-w-md py-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80">
              <Sparkles size={16} className="text-sun" />
              Your next chapter starts here
            </span>
            <h2 className="mt-7 text-5xl font-bold leading-tight">
              Learn by building.
              <span className="text-sun"> Grow by doing.</span>
            </h2>
            <p className="mt-5 max-w-sm leading-7 text-white/65">
              A focused space for full-stack lessons, hands-on practice, and
              steady progress.
            </p>
            <div className="mt-10 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["J", "R", "M"].map((letter, index) => (
                  <span
                    key={letter}
                    className={`grid size-9 place-items-center rounded-full border-2 border-ink text-xs font-bold text-ink ${
                      index === 1 ? "bg-sun" : "bg-white"
                    }`}
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <p className="text-sm text-white/70">
                Learn the tools behind modern web apps
              </p>
            </div>
          </div>
          <p className="relative text-xs text-white/40">
            HTML · CSS · JavaScript · React · Node · MongoDB
          </p>
        </aside>

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
          <div className="mb-8 lg:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold"
            >
              <Code2 className="text-teal" />
              {brand}
            </Link>
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            Learning workspace
          </p>
          <h1 className="mt-3 text-4xl font-bold">{title}</h1>
          <p className="mt-3 leading-6 text-ink/60">{subtitle}</p>
          {children}
          <p className="mt-8 rounded-2xl bg-paper p-4 text-xs leading-5 text-ink/60">
            Your password is sent securely to the Kodehug API and is never
            included in the returned account details.
          </p>
        </div>
      </div>
    </section>
  );
}

function PasswordField({
  register,
  error,
}: {
  register: ReturnType<typeof useForm<LoginFields>>["register"];
  error?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor="password" className="mb-2 block text-sm font-semibold">
        Password
      </label>
      <div className="relative">
        <LockKeyhole
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
        />
        <input
          id="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          placeholder="At least 8 characters"
          className="w-full rounded-2xl border border-ink/10 bg-white py-3.5 pl-11 pr-12 outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
          aria-invalid={Boolean(error)}
          {...register("password")}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-ink/45 hover:text-ink"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {error && <p className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: ({ user, token }) => {
      setAuth({ ...user, token });
      navigate("/dashboard", { replace: true });
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginFields) {
    loginMutation.mutate(values);
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to pick up where you left off."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            Email address
          </label>
          <div className="relative">
            <Mail
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
            />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-ink/10 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
          </div>
          {errors.email && (
            <p className="mt-1.5 text-sm text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <PasswordField register={register} error={errors.password?.message} />

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 font-semibold text-white transition hover:bg-teal disabled:opacity-60"
        >
          {loginMutation.isPending ? "Signing in..." : "Sign in"}{" "}
          <ArrowRight size={17} />
        </button>
        {loginMutation.isError && (
          <p role="alert" className="text-sm text-red-700">
            {loginMutation.error.message}
          </p>
        )}
      </form>

      <p className="mt-6 text-center text-sm text-ink/60">
        New to {brand}?{" "}
        <Link
          to="/register"
          className="font-semibold text-teal underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: ({ user, token }) => {
      setAuth({ ...user, token });
      navigate("/dashboard", { replace: true });
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", email: "", password: "" },
  });

  function onSubmit(values: RegisterFields) {
    registerMutation.mutate(values);
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Set up your learning space and start building."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="username"
            className="mb-2 block text-sm font-semibold"
          >
            Username
          </label>
          <div className="relative">
            <UserRound
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
            />
            <input
              id="username"
              autoComplete="username"
              placeholder="How should we call you?"
              className="w-full rounded-2xl border border-ink/10 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              aria-invalid={Boolean(errors.username)}
              {...register("username")}
            />
          </div>
          {errors.username && (
            <p className="mt-1.5 text-sm text-red-700">
              {errors.username.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            Email address
          </label>
          <div className="relative">
            <Mail
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
            />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-ink/10 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-teal focus:ring-4 focus:ring-teal/10"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
          </div>
          {errors.email && (
            <p className="mt-1.5 text-sm text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <PasswordField register={register} error={errors.password?.message} />

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 font-semibold text-white transition hover:bg-teal disabled:opacity-60"
        >
          {registerMutation.isPending ? "Creating account..." : "Create account"}{" "}
          <ArrowRight size={17} />
        </button>
        {registerMutation.isError && (
          <p role="alert" className="text-sm text-red-700">
            {registerMutation.error.message}
          </p>
        )}
      </form>

      <p className="mt-6 text-center text-sm text-ink/60">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-teal underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
