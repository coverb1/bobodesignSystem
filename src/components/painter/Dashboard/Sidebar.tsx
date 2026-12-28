
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
  { name: 'Dashboard', href: '/painter/dashboard', icon: 'dashboard' },
  { name: 'My Profile', href: '/painter/dashboard/profile', icon: 'person' },
  { name: 'My Services', href: '/painter/dashboard/services', icon: 'design_services' },
  { name: 'My Portfolio', href: '/painter/dashboard/portfolio', icon: 'photo_library' },
  { name: 'Customer Requests', href: '/painter/dashboard/requests', icon: 'assignment' },
  { name: 'My Schedule', href: '/painter/dashboard/schedule', icon: 'calendar_month' },
  { name: 'Messages', href: '/painter/dashboard/messages', icon: 'chat' },
  { name: 'Reviews', href: '/painter/dashboard/reviews', icon: 'star' },
];

function MaterialIcon({
  name,
}: {
  name: string;
}) {
  return (
    <span className="material-symbols-outlined text-[21px]">
      {name}
    </span>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-[260px] shrink-0 flex-col bg-[#171717] text-white">

      {/* LOGO */}
      <div className="border-b border-white/10 px-6 py-7">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          BOBO <span className="text-[#FF6514]">DESIGN HUB</span>
        </Link>

        <p className="mt-2 text-xs text-white/50">
          Painter Workspace
        </p>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="flex-1 px-4 py-6">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
          Main Menu
        </p>

        <nav className="space-y-1.5">
          {navigation.map((item) => {
            const isActive =
              item.href === '/painter/dashboard'
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#FF6514] text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <MaterialIcon name={item.icon} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* ACCOUNT */}
        <p className="mb-4 mt-10 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
          Account
        </p>

        <Link
          href="/painter/dashboard/settings"
          className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition ${
            pathname.startsWith('/painter/dashboard/settings')
              ? 'bg-[#FF6514] text-white'
              : 'text-white/70 hover:bg-white/10 hover:text-white'
          }`}
        >
          <MaterialIcon name="settings" />
          Settings
        </Link>
      </div>

      {/* LOGOUT */}
      <div className="border-t border-white/10 p-4">
        <Link
          href="/login"
          className="flex items-center gap-3 rounded-md px-3 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <MaterialIcon name="logout" />
          Logout
        </Link>
      </div>
    </aside>
  );
}
