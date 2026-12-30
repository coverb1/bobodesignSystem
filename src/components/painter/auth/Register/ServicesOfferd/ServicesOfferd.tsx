
'use client';

import Link from 'next/link';

const services = [
  'Interior Painting',
  'Exterior Painting',
  'Decorative Painting',
  'Wall Finishing',
  'Spray Painting',
  'Interior Design',
  'Plastering',
  'Other Services',
];

export default function ServiceOffered() {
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
        href="/painter/auth/Register/PersonalInformation"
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
            Showcase Your
            <br />
            Professional Skills.
          </h1>

          <p className="mt-5 text-sm leading-7 text-white/80">
            Tell customers about the services you provide,
            your experience and the projects you have completed.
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
            Professional Information
          </h2>

          <p className="mt-2 text-sm text-white/65">
            Step 2 of 3 — Tell us about your work.
          </p>

          {/* PROGRESS */}
          <div className="mt-6 flex gap-2">
            <div className="h-1.5 flex-1 bg-[#0074BA]" />
            <div className="h-1.5 flex-1 bg-[#0074BA]" />
            <div className="h-1.5 flex-1 bg-white/20" />
          </div>

          <form action="/signup/painter/security" className="mt-7 space-y-5">

            {/* SERVICES */}
            <div>
              <label className="mb-3 block text-sm font-semibold">
                Services You Offer
              </label>

              <p className="mb-4 text-xs text-white/60">
                Select all the services you provide.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {services.map((service) => (
                  <label
                    key={service}
                    className="flex items-center gap-2 text-xs text-white/85"
                  >
                    <input
                      type="checkbox"
                      name="services"
                      value={service}
                      className="h-4 w-4 accent-[#0074BA]"
                    />
                    {service}
                  </label>
                ))}
              </div>
            </div>

            {/* EXPERIENCE */}
            <div>
              <label
                htmlFor="experience"
                className="mb-2 block text-xs font-medium"
              >
                Years of Experience
              </label>

              <select
                id="experience"
                name="experience"
                required
                defaultValue=""
                className="h-11 w-full bg-white px-4 text-sm text-[#171717] outline-none transition focus:ring-2 focus:ring-[#0074BA]"
              >
                <option value="" disabled>
                  Select your experience
                </option>
                <option>Less than 1 year</option>
                <option>1–3 years</option>
                <option>4–6 years</option>
                <option>7–10 years</option>
                <option>More than 10 years</option>
              </select>
            </div>

            {/* DESCRIPTION */}
            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-xs font-medium"
              >
                About Your Experience
              </label>

              <textarea
                id="description"
                name="description"
                rows={4}
                required
                placeholder="Describe your skills and professional experience..."
                className="w-full resize-none bg-white px-4 py-3 text-sm text-[#171717] outline-none transition focus:ring-2 focus:ring-[#0074BA]"
              />
            </div>

            {/* PORTFOLIO */}
            <div>
              <label
                htmlFor="portfolio"
                className="mb-2 block text-xs font-medium"
              >
                Previous Project Photographs (Optional)
              </label>

              <input
                id="portfolio"
                name="portfolio"
                type="file"
                accept="image/*"
                multiple
                className="w-full bg-white p-2 text-xs text-[#171717] file:mr-3 file:border-0 file:bg-[#E6F2F9] file:px-3 file:py-2 file:font-medium file:text-[#0074BA]"
              />

              <p className="mt-2 text-xs text-white/50">
                Upload photographs of your completed work.
              </p>
            </div>

            {/* NAVIGATION BUTTONS */}
            <div className="flex gap-3">
              <Link
                href="/painter/auth/Register/PersonalInformation"
                className="flex h-12 flex-1 items-center justify-center border border-white/30 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Back
              </Link>

              <Link
                href="/painter/auth/Register/AccountSecurity"
                className="flex h-12 flex-1 items-center justify-center bg-[#0074BA] text-sm font-bold text-white transition hover:bg-[#005A91]"
              >
                Continue →
              </Link>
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
