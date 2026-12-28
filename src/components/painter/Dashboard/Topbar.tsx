
import Link from 'next/link';

export default function Topbar() {
  return (
    <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-gray-200 bg-white px-5 sm:px-8">

      {/* SEARCH */}
      <div className="hidden w-full max-w-md items-center gap-3 border border-gray-200 px-4 py-3 md:flex">
        <span className="material-symbols-outlined text-xl text-gray-400">
          search
        </span>

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm text-[#171717] outline-none placeholder:text-gray-400"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="ml-auto flex items-center gap-5">

        {/* NOTIFICATIONS */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center text-gray-600 transition hover:text-[#FF6514]"
        >
          <span className="material-symbols-outlined text-[23px]">
            notifications
          </span>

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FF6514]" />
        </button>

        <div className="h-8 w-px bg-gray-200" />

        {/* PAINTER ACCOUNT */}
        <Link
          href="/painter/dashboard/profile"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF0E8] font-bold text-[#FF6514]">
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

          <span className="material-symbols-outlined text-lg text-gray-500">
            keyboard_arrow_down
          </span>
        </Link>
      </div>
    </header>
  );
}
