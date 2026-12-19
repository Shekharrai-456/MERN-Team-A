
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/services/api";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      login(data.user || data, data.token);
      router.push("/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
   <main className="flex min-h-screen items-center justify-center bg-[#F3E9DC] px-5 py-10">
  <div className="border border-slate-300 rounded-lg p-6 max-w-md w-full mx-auto shadow-sm md:p-8 bg-white">
      <div className="mb-8">
        <h1 className="text-slate-900 text-3xl font-bold mb-4 dark:text-slate-50">
          Sign in
        </h1>

        <p className="text-slate-600 text-base leading-relaxed dark:text-slate-400">
          Sign in to your account to access your dashboard and manage your account.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>

        <div>
          <label htmlFor="email" className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">
            Email
          </label>

          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="purnima@example.com"
            required
            className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
              className="px-3 py-2.5 pr-16 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-primary font-medium"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="flex items-start flex-wrap gap-2">

          <label className="flex items-center">
            <input
              type="checkbox"
              name="remember"
              className="h-4 w-4 accent-primary"
            />

            <span className="ml-3 text-sm text-slate-700 dark:text-slate-300">
              Remember me
            </span>
          </label>

          <Link
            href="/forgot-password"
            className="ml-auto text-sm font-medium text-primary hover:underline"
          >
            Forgot password?
          </Link>

        </div>

        {error && (
          <p role="alert" className="text-sm text-red-700">{error}</p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex items-center justify-center gap-2 w-full py-2.5 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-primary bg-primary hover:opacity-90 transition-all"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </button>

        <div className="text-slate-900 text-sm text-center dark:text-slate-50">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-primary hover:underline ml-1 font-medium"
          >
            Sign up
          </Link>
        </div>

      </form>
    </div>
    </main>
  );
}
