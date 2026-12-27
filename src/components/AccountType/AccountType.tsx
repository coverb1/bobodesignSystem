
import Link from 'next/link';

export default function ChooseAccountPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center bg-white px-5 py-8">

      {/* BRAND */}
      <div className="absolute left-6 top-6 sm:left-10 sm:top-8">
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-[#171717]">
          BOBO <span className="text-[#FF6514]">DESIGN HUB</span>
        </Link>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex w-full flex-1 flex-col items-center justify-center py-20">

        {/* HEADING */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
            Welcome to BOBO DESIGN HUB
          </h1>

          <p className="mt-4 text-base text-[#737373] sm:text-lg">
            Which describes you best?
          </p>
        </div>

        {/* ACCOUNT TYPE CARDS */}
        <div className="grid w-full max-w-[650px] grid-cols-1 gap-5 sm:grid-cols-2">

          {/* CUSTOMER CARD */}
          <Link
            href="/customer/auth/Signup"
            className="group flex flex-col items-center border border-[#E5E5E5] bg-[#FAFAFA] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6514] hover:shadow-lg"
          >

            {/* ICON BACKGROUND */}
            <div className="flex h-[190px] w-full items-center justify-center bg-[#FFF0E8] transition-colors duration-300 group-hover:bg-[#FFE1D1]">

              <svg
                width="85"
                height="85"
                viewBox="0 0 100 100"
                fill="none"
                stroke="#171717"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* PERSON */}
                <circle cx="37" cy="24" r="10" />
                <path d="M15 72c0-17 9-27 22-27 7 0 12 2 16 7" />

                {/* BRIEFCASE */}
                <rect x="48" y="52" width="38" height="29" rx="4" />
                <path d="M59 52v-7h16v7" />
                <path d="M48 64h38" />
                <path d="M64 64v5h7v-5" />
              </svg>

            </div>

            {/* CARD TITLE */}
            <h2 className="mt-5 flex items-center gap-2 text-lg font-bold text-[#171717]">
              Im looking for a painter
              <span className="text-[#FF6514] transition-transform group-hover:translate-x-1">
                →
              </span>
            </h2>

            <p className="mt-2 text-sm text-[#737373]">
              Find professionals and hire painters
            </p>

          </Link>

          {/* PAINTER CARD */}
          <Link
            href="/painter/auth/Register/PersonalInformation"
            className="group flex flex-col items-center border border-[#E5E5E5] bg-[#FAFAFA] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6514] hover:shadow-lg"
          >

            {/* ICON BACKGROUND */}
            <div className="flex h-[190px] w-full items-center justify-center bg-[#FFF0E8] transition-colors duration-300 group-hover:bg-[#FFE1D1]">

              <svg
                width="85"
                height="85"
                viewBox="0 0 100 100"
                fill="none"
                stroke="#171717"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* PERSON */}
                <circle cx="37" cy="24" r="10" />
                <path d="M15 72c0-17 9-27 22-27 7 0 12 2 16 7" />

                {/* LAPTOP / WORKSPACE */}
                <path d="M45 52h40l-7 29H38l7-29Z" />
                <path d="M33 83h56" />
                <path d="M61 63h8" />
              </svg>

            </div>

            {/* CARD TITLE */}
            <h2 className="mt-5 flex items-center gap-2 text-lg font-bold text-[#171717]">
              Im a painter
              <span className="text-[#FF6514] transition-transform group-hover:translate-x-1">
                →
              </span>
            </h2>

            <p className="mt-2 text-sm text-[#737373]">
              Showcase your work and find customers
            </p>

          </Link>

        </div>

        {/* LOGIN LINK */}
        <p className="mt-10 text-sm text-[#737373]">
          Already have an account?{' '}
          <Link
            href="/auth/Login"
            className="font-semibold text-[#FF6514] transition hover:underline"
          >
            Log in
          </Link>
        </p>

      </div>

      {/* FOOTER */}
      {/* <footer className="w-full text-center text-xs text-[#A3A3A3]">
        © {new Date().getFullYear()} BOBO DESIGN HUB. All rights reserved.
      </footer> */}

    </main>
  );
}
