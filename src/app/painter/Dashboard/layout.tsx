
import { ReactNode } from 'react';
import Sidebar from '@/components/painter/Dashboard/Sidebar';
import Topbar from '@/components/painter/Dashboard/Topbar';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-[#F8F8F8]">

      {/* SIDEBAR SPACE */}
      <div className="hidden w-[260px] shrink-0 md:block">
        <Sidebar />
      </div>

      {/* MAIN AREA */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* TOPBAR */}
        <Topbar />

        {/* PAGE CONTENT */}
        <main className="min-h-screen min-w-0 flex-1 px-5 py-7 sm:px-8">
          {children}
        </main>

      </div>
    </div>
  );
}
