'use client';

import Link from 'next/link';

export default function SignupPage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#171717]">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/edited.jpg')",
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/55" />

      {/* BACK BUTTON */}
      <button
        type="button"
        onClick={() => window.history.back()}
        aria-label="Go back"
        className="absolute left-6 top-6 z-30 flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-all duration-300 hover:border-[#0074BA] hover:bg-[#0074BA]"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
      </button>

      {/* MAIN CONTENT */}
      <div className="relative z-10 grid min-h-screen w-full max-w-[1500px] grid-cols-1 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative hidden items-center justify-center lg:flex">

          {/* VERTICAL DIVIDER */}
          <div className="absolute inset-y-[12%] right-0 w-[2px] bg-white/80" />

          <div className="max-w-[430px] px-10 text-white">

            {/* BRAND */}
            <Link href="/" className="inline-block">
              <h1 className="text-4xl font-extrabold tracking-tight">
                BOBO <span className="text-[#ffffff]">DESIGN HUB</span>
              </h1>
            </Link>

            <div className="mt-8 h-1 w-20" />

            {/* INTRODUCTION */}
            <h2 className="mt-8 text-4xl font-bold leading-tight">
              Bring Your
              <br />
              Ideas to Life.
            </h2>

            <p className="mt-5 max-w-[350px] text-sm leading-7 text-white/80">
              Join BOBO DESIGN HUB and discover professional
              painting, building and interior design services.
            </p>

          </div>
        </div>

        {/* RIGHT SIDE - SIGNUP FORM */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10">

          <div className="w-full max-w-[430px] rounded-sm border border-white/15 bg-black/45 p-7 text-white shadow-2xl backdrop-blur-md sm:p-9">

            {/* MOBILE BRAND */}
            <Link href="/" className="mb-7 inline-block lg:hidden">
              <span className="text-xl font-extrabold">
                BOBO <span className="text-[#0074BA]">DESIGN HUB</span>
              </span>
            </Link>

            {/* HEADING */}
            <div className="mb-7">
              <h1 className="text-3xl font-bold text-white">
                Create Account
              </h1>

              <p className="mt-2 text-sm text-white/65">
                Join us and get started today.
              </p>
            </div>

            {/* SIGNUP FORM */}
            <form className="space-y-4">

              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium text-white"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="h-11 w-full border border-white/20 bg-white px-4 text-sm text-[#171717] outline-none transition focus:border-[#0074BA] focus:ring-2 focus:ring-[#0074BA]/20"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium text-white"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="h-11 w-full border border-white/20 bg-white px-4 text-sm text-[#171717] outline-none transition focus:border-[#0074BA] focus:ring-2 focus:ring-[#0074BA]/20"
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-medium text-white"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  required
                  className="h-11 w-full border border-white/20 bg-white px-4 text-sm text-[#171717] outline-none transition focus:border-[#0074BA] focus:ring-2 focus:ring-[#0074BA]/20"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-medium text-white"
                >
                  Password
                </label>

                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create your password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="h-11 w-full border border-white/20 bg-white px-4 text-sm text-[#171717] outline-none transition focus:border-[#0074BA] focus:ring-2 focus:ring-[#0074BA]/20"
                />
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-xs font-medium text-white"
                >
                  Confirm Password
                </label>

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="h-11 w-full border border-white/20 bg-white px-4 text-sm text-[#171717] outline-none transition focus:border-[#0074BA] focus:ring-2 focus:ring-[#0074BA]/20"
                />
              </div>

              {/* TERMS */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 accent-[#0074BA]"
                />

                <label
                  htmlFor="terms"
                  className="text-xs leading-5 text-white/75"
                >
                  I agree to the{' '}
                  <Link
                    href="/terms"
                    className="font-medium text-[#DBB600] hover:underline"
                  >
                    Terms and Conditions
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/privacy"
                    className="font-medium text-[#DBB600] hover:underline"
                  >
                    Privacy Policy
                  </Link>.
                </label>
              </div>

              {/* SIGNUP BUTTON */}
              <button
                type="submit"
                className="mt-3 flex h-12 w-full items-center justify-center gap-3 bg-[#0074BA] text-sm font-bold text-white transition duration-300 hover:bg-[#005A91]"
              >
                Create Account
                <span aria-hidden="true">→</span>
              </button>

            </form>

            {/* DIVIDER */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/25" />

              <span className="text-xs text-white/60">
                Or continue with
              </span>

              <div className="h-px flex-1 bg-white/25" />
            </div>

            {/* GOOGLE SIGNUP */}
            <button
              type="button"
              className="flex h-11 w-full items-center justify-center gap-3 border border-white/30 bg-white/10 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <span className="text-lg font-bold text-white">G</span>
              Sign up with Google
            </button>

            {/* LOGIN LINK */}
            <p className="mt-7 text-center text-xs text-white/70">
              Already have an account?{' '}
              <Link
                href="/auth/Login"
                className="font-bold text-[#DBB600] hover:underline"
              >
                Login here
              </Link>
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}
