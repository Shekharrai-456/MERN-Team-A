
"use client";

import { useState } from "react";
import Link from "next/link";


export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration UI is working!");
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

          <div className="mt-6">
            <button
              type="submit"
              className="flex items-center justify-center py-2.5 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-primary bg-primary hover:opacity-90 transition-all w-full mb-4"
            >
              Create an account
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
