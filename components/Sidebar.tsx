'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { useApp } from '@/lib/context/AppContext';

const menuItems = [
  { href: '/dashboard', label: 'Overview', icon: '🩺' },
  { href: '/dashboard/appointments', label: 'Appointments', icon: '🗓️' },
  { href: '/dashboard/patients', label: 'Patients', icon: '👥' },
  { href: '/dashboard/staff', label: 'Staff Roster', icon: '👩‍⚕️' },
  { href: '/dashboard/financial-ratio', label: 'Reports', icon: '📊' },
  { href: '/dashboard/settings', label: 'Settings', icon: '⚙️' }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { currentUser } = useApp();
  const formatMobile = (mobile?: string) => {
    if (!mobile) return 'Duty Desk';
    return `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;
  };

  return (
    <aside className="w-64 bg-[#0C5B5D] text-white min-h-screen flex flex-col fixed left-0 top-0 h-screen z-20">
      <div className="px-6 pt-6 pb-4 border-b border-white/20 h-16 flex items-center">
        <Logo variant="white" />
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white font-medium'
                      : 'hover:bg-white/10 text-white/90'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-white/20">
        <div className="bg-white/10 rounded-xl p-4 space-y-1">
          <p className="text-xs uppercase tracking-wider text-white/70">On Duty</p>
          <p className="text-lg font-semibold">{currentUser?.name ?? 'Senior Consultant'}</p>
          <p className="text-sm text-white/80 capitalize">
            {currentUser?.role ?? 'doctor'} · Cardiac Sciences
          </p>
          <p className="text-xs text-white/70">{formatMobile(currentUser?.mobile)}</p>
          <p className="text-xs text-white/70 mt-2">Doctor ID · PH-DOC-07</p>
        </div>
      </div>
    </aside>
  );
}
