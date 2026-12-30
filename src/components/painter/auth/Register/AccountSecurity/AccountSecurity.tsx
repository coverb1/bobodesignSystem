
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function PainterSecurityPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }

    if (!terms) {
      setError('Please accept the Terms and Conditions.');
      return;
    }

    setError('Registration form is ready. Backend connection is the next step.');
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#171717] px-5 py-12">

      {/* BACKGROUND */}
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/edited.jpg')" }}
      />
      <div className="fixed inset-0 bg-black/55" />

      {/* BACK BUTTON */}
      <Link
        href="/painter/auth/Register/ServicesOfferd"
        aria-label="Go back"
        className="fixed left-6 top-6 z-30 flex h-10 w-10 items-center justify-center border border-white/30 text-white transition hover:bg-[#0074BA]"
      >
        ←
      </Link>

      {/* LEFT SIDE */}
      <div className="relative z-10 hidden min-h-screen w-1/2 items-center justify-center lg:flex">
        <div className="absolute inset-y-[12%] right-0 w-[2px] bg-white/80" />

        <div className="max-w-[430px] px-10 text-white">
          {/* <Link href="/" className="text-4xl font-extrabold">
            BOBO DESIGN HUB
          </Link> */}

          <div className="mt-8 h-1 w-20 " />

          <h1 className="mt-8 text-4xl font-bold leading-tight">
            Secure Your
            <br />
            Professional Account.
          </h1>

          <p className="mt-5 text-sm leading-7 text-white/80">
            You are almost there. Create a secure password
            to complete your professional registration.
          </p>
        </div>
      </div>

      {/* FORM */}
      <div className="relative z-10 flex w-full items-center justify-center lg:w-1/2">
        <div className="w-full max-w-[480px] border border-white/15 bg-black/45 p-7 text-white shadow-2xl backdrop-blur-md sm:p-9">

          {/* MOBILE BRAND */}
          <Link
            href="/"
            className="mb-7 inline-block text-xl font-extrabold lg:hidden"
          >
            BOBO <span className="text-[#0074BA]">DESIGN HUB</span>
          </Link>

          <h2 className="mt-5 text-3xl font-bold text-white">
            Account Security
          </h2>

          <p className="mt-2 text-sm text-white/65">
            Step 3 of 3 — Protect your account.
          </p>

          {/* PROGRESS */}
          <div className="mt-6 flex gap-2">
            <div className="h-1.5 flex-1 bg-[#0074BA]" />
            <div className="h-1.5 flex-1 bg-[#0074BA]" />
            <div className="h-1.5 flex-1 bg-[#0074BA]" />
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">

            {/* PASSWORD */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs font-medium"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
                className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none transition focus:ring-2 focus:ring-[#0074BA]"
              />

              <p className="mt-2 text-xs text-white/50">
                Use at least 8 characters.
              </p>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-xs font-medium"
              >
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none transition focus:ring-2 focus:ring-[#0074BA]"
              />
            </div>

            {/* TERMS */}
            <label className="flex items-start gap-3 text-xs leading-5 text-white/75">
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#0074BA]"
              />

              <span>
                I agree to the{' '}
                <Link
                  href="/terms"
                  className="font-semibold text-[#DBB600] hover:underline"
                >
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#DBB600] hover:underline"
                >
                  Privacy Policy
                </Link>.
              </span>
            </label>

            {/* REVIEW NOTICE */}
            <div className="border border-white/15 bg-white/5 p-4">
              <h3 className="text-xs font-bold">
                Professional Account Review
              </h3>

              <p className="mt-2 text-xs leading-5 text-white/60">
                Your professional profile will be reviewed by our team
                before it becomes publicly available.
              </p>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p role="alert" className="text-xs text-[#DBB600]">
                {error}
              </p>
            )}

            {/* BUTTONS */}
            <div className="flex gap-3">
              <Link
                href="/painter/auth/Register/ServicesOfferd"
                className="flex h-12 flex-1 items-center justify-center border border-white/30 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Back
              </Link>

              <button
                type="submit"
                className="flex h-12 flex-1 items-center justify-center bg-[#0074BA] text-sm font-bold text-white transition hover:bg-[#005A91]"
              >
                Create Account
              </button>
            </div>
          </form>

          {/* LOGIN */}
          <p className="mt-7 text-center text-xs text-white/70">
            Already have an account?{' '}
            <Link
              href="/auth/Login"
              className="font-bold text-[#DBB600] transition hover:underline"
            >
              Login here
            </Link>
          </p>

        </div>
      </div>
    </main>
  );
}
