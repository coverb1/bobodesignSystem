
import Link from 'next/link';

export default function Topbar() {
  return (
    <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-[#E5E5E5] bg-white px-5 sm:px-8">

      {/* SEARCH */}
      <div className="hidden w-full max-w-md items-center gap-3 border border-[#E5E5E5] px-4 py-3 transition focus-within:border-[#0074BA] md:flex">
        <span className="material-symbols-outlined text-xl text-[#0074BA]">
          search
        </span>

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#737373]"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="ml-auto flex items-center gap-5">

        {/* NOTIFICATIONS */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center text-[#737373] transition hover:text-[#0074BA]"
        >
          <span className="material-symbols-outlined text-[23px]">
            notifications
          </span>

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#DBB600]" />
        </button>

        <div className="h-8 w-px bg-[#E5E5E5]" />

        {/* PAINTER ACCOUNT */}
        <Link
          href="/painter/dashboard/profile"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F2F9] font-bold text-[#0074BA]">
            P
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-[#171717]">
              Painter Account
            </p>

            <p className="text-xs text-[#737373]">
              Professional
            </p>
          </div>

          <span className="material-symbols-outlined text-lg text-[#737373]">
            keyboard_arrow_down
          </span>
        </Link>

      </div>
    </header>
  );
}
