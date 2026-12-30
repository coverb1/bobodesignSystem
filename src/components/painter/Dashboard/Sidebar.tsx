
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
  { name: 'Dashboard', href: '/painter/Dashboard', icon: 'dashboard' },
  { name: 'My Profile', href: '/painter/Dashboard/Profile', icon: 'person' },
  // { name: 'My Services', href: '/painter/dashboard/services', icon: 'design_services' },
  { name: 'My Portfolio', href: '/painter/dashboard/portfolio', icon: 'photo_library' },
  { name: 'Customer Requests', href: '/painter/dashboard/requests', icon: 'assignment' },
  { name: 'My Schedule', href: '/painter/dashboard/schedule', icon: 'calendar_month' },
  { name: 'Messages', href: '/painter/Dashboard/Messages', icon: 'chat' },
  { name: 'Reviews', href: '/painter/dashboard/reviews', icon: 'star' },
];

function MaterialIcon({ name }: { name: string }) {
  return (
    <span className="material-symbols-outlined text-[21px]">
      {name}
    </span>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[260px] flex-col overflow-y-auto border-r border-[#E5E5E5] bg-white text-[#171717]">

      {/* LOGO */}
      <div className="border-b border-[#E5E5E5] px-6 py-7">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          BOBO <span className="text-[#0074BA]">DESIGN HUB</span>
        </Link>

        <p className="mt-2 text-xs text-[#737373]">
          Painter Workspace
        </p>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="flex-1 py-6">

        <p className="mb-4 px-7 text-[10px] font-bold uppercase tracking-[2px] text-[#A3A3A3]">
          Main Menu
        </p>

        <nav className="space-y-1 pr-4">
          {navigation.map((item) => {
            const isActive =
              item.href === '/painter/Dashboard'
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative flex items-center gap-3 px-7 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#E6F2F9] text-[#0074BA] before:absolute before:bottom-3 before:left-0 before:top-3 before:w-[3px] before:rounded-full before:bg-[#0074BA]'
                    : 'text-[#737373] hover:bg-[#E6F2F9]/70 hover:text-[#0074BA]'
                }`}
              >
                <MaterialIcon name={item.icon} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* ACCOUNT */}
        <p className="mb-4 mt-10 px-7 text-[10px] font-bold uppercase tracking-[2px] text-[#A3A3A3]">
          Account
        </p>

        <nav className="pr-4">
          <Link
            href="/painter/dashboard/settings"
            className={`relative flex items-center gap-3 px-7 py-3 text-sm font-medium transition ${
              pathname.startsWith('/painter/dashboard/settings')
                ? 'bg-[#E6F2F9] text-[#0074BA] before:absolute before:bottom-0 before:left-0 before:top-0 before:w-[3px] before:bg-[#0074BA]'
                : 'text-[#737373] hover:bg-[#E6F2F9]/70 hover:text-[#0074BA]'
            }`}
          >
            <MaterialIcon name="settings" />
            <span>Settings</span>
          </Link>
        </nav>

      </div>

      {/* BOTTOM INFORMATION */}
      <div className="border-t border-[#E5E5E5] p-5">

        <div className="bg-[#E6F2F9] p-4">
          <div className="mb-3 flex h-10 w-10 items-center justify-center bg-white text-[#0074BA]">
            <MaterialIcon name="brush" />
          </div>

          <h3 className="text-sm font-bold text-[#171717]">
            Grow Your Business
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#737373]">
            Keep your portfolio updated and attract more customers.
          </p>

          <Link
            href="/painter/dashboard/portfolio"
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0074BA] transition hover:text-[#005A91]"
          >
            Update Portfolio
            <MaterialIcon name="arrow_forward" />
          </Link>
        </div>

        {/* LOGOUT */}
        <Link
          href="/login"
          className="mt-4 flex items-center gap-3 px-2 py-3 text-sm font-medium text-[#737373] transition hover:text-[#007755]"
        >
          <MaterialIcon name="logout" />
          Logout
        </Link>

      </div>

    </aside>
  );
}
