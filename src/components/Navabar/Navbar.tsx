'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

type NavigationItem = {
  label: string;
  href: string;
  dropdown?: boolean;
};

const navigation: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', dropdown: true },
  { label: 'Professionals', href: '/professionals', dropdown: true },
  { label: 'Project', href: '/projects', dropdown: true },
  { label: 'Live', href: '/live' },
  { label: 'More', href: '/more', dropdown: true },
];

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={`transition-transform ${open ? 'rotate-180' : ''}`}
    >
      <path d="m5 9 7 7 7-7" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="10.5" cy="10.5" r="7.5" />
      <path d="m21 21-5-5" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleDropdown = (label: string) =>
    setActiveDropdown((prev) => (prev === label ? null : label));

  const closeMenus = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const toggleSearch = () => {
    setSearchOpen((prev) => !prev);
    closeMenus();
  };

  const itemClass =
    'flex items-center gap-1.5 whitespace-nowrap border-b-2 border-transparent py-2 text-[13px] font-semibold text-black transition-colors hover:border-[#FF6514] hover:text-[#FF6514]';

  return (
    <header className={`${inter.className} relative z-50 w-full bg-white`}>
      <nav className="flex h-16 w-full items-center border-b border-[#eeeeee] xl:h-[72px]">
        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenus}
          className="flex h-full w-[220px] shrink-0 items-center bg-[#FF6514] pl-6 xl:w-[320px] xl:pl-14 2xl:w-[370px]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 81% 100%, 0 100%)' }}
        >
          <span className="whitespace-nowrap text-xl font-extrabold text-white xl:text-[22px]">
            BOBO DESIGN
          </span>
        </Link>

        {/* DESKTOP */}
        <div className="hidden h-full flex-1 items-center justify-center xl:flex">
          <div className="flex items-center gap-8 2xl:gap-10">
            {navigation.map((item) => (
              <div key={item.label} className="relative flex items-center">
                {item.dropdown ? (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.label)}
                      aria-expanded={activeDropdown === item.label}
                      className={itemClass}
                    >
                      {item.label}
                    </button>

                    {activeDropdown === item.label && (
                      <div className="absolute left-0 top-full z-50 mt-3 w-[200px] border border-[#eeeeee] bg-white py-2 shadow-md">
                        <Link
                          href={item.href}
                          onClick={closeMenus}
                          className="block px-4 py-3 text-sm font-medium hover:bg-[#FFF0E8] hover:text-[#FF6514]"
                        >
                          View all {item.label}
                        </Link>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    className={itemClass}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <Link
            href="/contact"
            onClick={closeMenus}
            className="ml-8 flex h-9 w-[124px] items-center justify-center gap-2 whitespace-nowrap bg-[#FF6514] text-[12px] font-semibold text-white transition-colors hover:bg-[#DB5015]"
          >
            Get in touch
          </Link>
          <button
            type="button"
            onClick={toggleSearch}
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            className="ml-6 text-black hover:text-[#FF6514]"
          >
            <SearchIcon />
          </button>
        </div>

        {/* MOBILE + TABLET CONTROLS */}
        <div className="ml-auto flex items-center gap-4 pr-4 xl:hidden">
          <button type="button" onClick={toggleSearch} aria-label="Toggle search">
            <SearchIcon />
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setActiveDropdown(null);
              setSearchOpen(false);
            }}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            className="w-7 text-2xl text-black"
          >
            {mobileOpen ? '×' : '☰'}
          </button>
        </div>
      </nav>

      {searchOpen && (
        <form
          action="/search"
          method="GET"
          className="absolute left-0 top-full flex w-full items-center gap-3 border-b border-[#eeeeee] bg-white p-4 shadow-md"
        >
          <input
            type="search"
            name="q"
            placeholder="Search here..."
            aria-label="Search"
            required
            className="min-w-0 flex-1 text-sm"
          />
          <button type="submit" className="bg-[#FF6514] px-5 py-3 text-sm font-semibold text-white">
            Search
          </button>
        </form>
      )}

      {mobileOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-5 bg-white p-5 shadow-lg xl:hidden">
          {navigation.map((item) => (
            <div key={item.label}>
              {item.dropdown ? (
                <>
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={activeDropdown === item.label}
                    className="flex w-full items-center justify-between text-sm font-semibold"
                  >
                    {item.label}
                    <Chevron open={activeDropdown === item.label} />
                  </button>
                  {activeDropdown === item.label && (
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="mt-3 block border-l-2 border-[#FF6514] py-2 pl-4 text-sm"
                    >
                      View all {item.label}
                    </Link>
                  )}
                </>
              ) : (
                <Link href={item.href} onClick={closeMenus} className="block text-sm font-semibold">
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link
            href="/contact"
            onClick={closeMenus}
            className="bg-[#FF6514] px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Get in touch
          </Link>
        </div>
      )}
    </header>
  );
}