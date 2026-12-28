
import Link from 'next/link';
import DashboardCards from '@/components/painter/Dashboard/DashboardCards';
import RecentRequests from '@/components/painter/Dashboard/RecentRequests';

export default function PainterDashboardPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8">

      {/* PAGE HEADING */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#171717]">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-[#737373]">
            Welcome back! Here is an overview of your painting business.
          </p>
        </div>

        <Link
          href="/painter/dashboard/portfolio"
          className="flex h-11 items-center gap-2 bg-[#FF6514] px-5 text-sm font-bold text-white transition hover:bg-[#DB5015]"
        >
          <span className="material-symbols-outlined text-xl">
            add
          </span>
          Add New Project
        </Link>
      </div>

      {/* STATISTICS */}
      <DashboardCards />

      {/* RECENT REQUESTS */}
      <RecentRequests />

    </div>
  );
}
