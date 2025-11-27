'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/lib/context/AppContext';

export default function Header() {
  const { currentUser } = useApp();
  const greeting = currentUser ? `Namaste, ${currentUser.name.split(' ')[0]}!` : 'Namaste!';
  const subText = 'Consulting Suite · Prime Hospital, Mumbai';
  const shiftLabel = 'Consultation · Morning OPD (8:00 AM - 2:00 PM)';
  const [hospitalTime, setHospitalTime] = useState('');

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata'
    };
    const updateTime = () => {
      setHospitalTime(new Intl.DateTimeFormat('en-IN', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const formatMobile = (mobile?: string) => {
    if (!mobile) return 'Duty Desk';
    return `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;
  };

  return (
    <header className="bg-gray-100 border-b border-gray-200 px-6 fixed top-0 right-0 left-64 z-10 h-16 flex items-center">
      <div className="flex items-center justify-between gap-4 w-full min-w-0">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="flex-shrink-0 min-w-0">
            <div className="inline-flex items-center gap-2 bg-[#0C5B5D]/10 text-[#0C5B5D] text-xs font-semibold px-3 py-1 rounded-full mb-0.5">
              <span>🩺</span>
              <span>Cardiology</span>
            </div>
            <h2 className="text-base font-semibold text-gray-800 whitespace-nowrap truncate">{greeting}</h2>
            <p className="text-xs text-gray-500 truncate">{subText}</p>
          </div>
          
          <div className="flex-1 max-w-md min-w-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-4 py-1.5 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0C5B5D] focus:border-transparent bg-white text-sm"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                🔍
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-xs text-gray-500 text-right hidden lg:block">
            <p className="font-semibold text-gray-700">Hospital Time</p>
            <p>{hospitalTime || '--:--'}</p>
          </div>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors shrink-0" aria-label="Notifications">
            <span className="text-xl">🔔</span>
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors shrink-0" aria-label="Settings">
            <span className="text-xl">⚙️</span>
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-gray-300 shrink-0">
            <div className="w-9 h-9 bg-[#0C5B5D] rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0">
              {(currentUser?.name || 'Desk').charAt(0).toUpperCase()}
            </div>
            <div className="text-right hidden xl:block">
              <p className="text-sm font-medium text-gray-800 truncate max-w-[140px]">{currentUser?.name ?? 'Front Desk Officer'}</p>
              <p className="text-xs text-gray-500 truncate max-w-[140px]">{shiftLabel}</p>
              <p className="text-xs text-gray-500 truncate max-w-[140px]">{formatMobile(currentUser?.mobile)}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
