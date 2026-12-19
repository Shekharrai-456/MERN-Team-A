
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/services/api";
import { useAuth } from "@/context/AuthContext";


export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    const password = form.get("password");
    const confirmPassword = form.get("confirmPassword");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setSubmitting(false);
      return;
    }

    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          password,
          address: {
            city: form.get("city"),
            province: form.get("province"),
            country: "Nepal",
          },
        }),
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
      <div className="border border-slate-300 rounded-lg p-6 max-w-2xl w-full mx-auto shadow-sm md:p-8 bg-white">

        <h1 className="text-slate-900 text-3xl font-bold mb-4">
          Sign up
        </h1>

        <p className="text-slate-600 text-base mt-6 mb-8">
          Create your account and get started
        </p>

        <form className="w-full" onSubmit={handleSubmit}>

          <div className="grid sm:grid-cols-2 gap-6">

            <div>
              <label htmlFor="name" className="mb-2 text-slate-900 font-medium text-sm inline-block">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Purnima"
                required
                className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 text-slate-900 font-medium text-sm inline-block">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="purnima@example.com"
                required
                className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
              />
            </div>

            <div>
              <label htmlFor="mobile" className="mb-2 text-slate-900 font-medium text-sm inline-block">
                Mobile Number
              </label>
              <input
                type="tel"
                id="mobile"
                name="phone"
                placeholder="+97700000000"
                required
                className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 text-slate-900 font-medium text-sm inline-block">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  minLength={8}
                  required
                  className="px-3 py-2.5 pr-16 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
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

            <div>
              <label htmlFor="confirmPassword" className="mb-2 text-slate-900 font-medium text-sm inline-block">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                minLength={6}
                required
                className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
              />
            </div>

            <div>
              <label htmlFor="city" className="mb-2 text-slate-900 font-medium text-sm inline-block">
                Address (City)
              </label>
              <input
                type="text"
                id="city"
                name="city"
                placeholder="For e.g. Kathmandu"
                required
                className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
              />
            </div>

            <div>
              <label htmlFor="province" className="mb-2 text-slate-900 font-medium text-sm inline-block">
                Address (Province)
              </label>
              <input
                type="text"
                id="province"
                name="province"
                placeholder="For e.g. Bagmati"
                required
                className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary"
              />
            </div>

            <div className="flex items-start flex-wrap gap-2 sm:col-span-2">
              <label className="flex items-center group">
                <input
                  type="checkbox"
                  required
                  className="h-4 w-4 accent-primary"
                />
                <span className="ml-3 text-sm text-slate-700">
                  I accept the
                </span>
              </label>

              <a href="#" className="text-sm font-medium text-primary hover:underline">
                Terms and Conditions
              </a>
            </div>

          </div>

          {error && (
            <p role="alert" className="mt-5 text-sm text-red-700">{error}</p>
          )}

          <div className="mt-6">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center justify-center py-2.5 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-primary bg-primary hover:opacity-90 transition-all w-full mb-4"
            >
              {submitting ? "Creating account..." : "Create an account"}
            </button>

            <div className="text-slate-900 text-sm text-center">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline ml-1 font-medium">
                Sign in
              </Link>
            </div>
          </div>

        </form>
      </div>
    </main>
  );
}
