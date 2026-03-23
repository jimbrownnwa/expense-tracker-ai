'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  {
    href: '/',
    label: 'Dashboard',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="7" height="7" rx="1" fill="currentColor" />
        <rect x="11" y="2" width="7" height="7" rx="1" fill="currentColor" />
        <rect x="2" y="11" width="7" height="7" rx="1" fill="currentColor" />
        <rect x="11" y="11" width="7" height="7" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: '/expenses',
    label: 'Expenses',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="16" height="2" rx="1" fill="currentColor" />
        <rect x="2" y="9" width="16" height="2" rx="1" fill="currentColor" />
        <rect x="2" y="14" width="16" height="2" rx="1" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="hidden md:flex fixed left-0 top-0 h-full w-60 flex-col bg-surface z-50">
        {/* App title */}
        <div className="px-6 py-6 border-b border-border">
          <span className="text-xl font-bold text-text-primary">
            Expense<span className="text-accent">Tracker</span>
          </span>
        </div>

        {/* Nav links */}
        <ul className="flex flex-col gap-1 p-4 flex-1">
          {navLinks.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  {icon}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile bottom tab bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-50">
        <ul className="flex">
          {navLinks.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  className={`flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                    isActive ? 'text-accent' : 'text-text-secondary'
                  }`}
                >
                  {icon}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
