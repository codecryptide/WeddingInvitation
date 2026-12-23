import React, { useEffect, useState } from 'react';
import { WEDDING_DATA } from '../config/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calcTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_DATA.eventDateISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const CountdownTimer: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [time, setTime] = useState<TimeLeft>(calcTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (time.isPast) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8B858]/20 border border-[#E8B858]/60 text-[#FFE8A3] text-xs font-pixel">
        ★ Hari Bahagia Telah Tiba ★
      </div>
    );
  }

  const units = [
    { label: 'Hari', value: String(time.days).padStart(2, '0') },
    { label: 'Jam', value: String(time.hours).padStart(2, '0') },
    { label: 'Menit', value: String(time.minutes).padStart(2, '0') },
    { label: 'Detik', value: String(time.seconds).padStart(2, '0') },
  ];

  return (
    <div className={`grid grid-cols-4 ${compact ? 'gap-1.5' : 'gap-2.5'}`}>
      {units.map((u) => (
        <div
          key={u.label}
          className={`flex flex-col items-center justify-center rounded-lg border border-[#E8B858]/40 bg-[#10242E]/85 backdrop-blur-sm ${
            compact ? 'px-2 py-1.5' : 'px-3 py-2.5'
          } shadow-md`}
        >
          <span
            className={`font-pixel font-bold text-[#FFD166] leading-none ${
              compact ? 'text-sm' : 'text-lg sm:text-xl'
            }`}
          >
            {u.value}
          </span>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#B6D5DC] mt-1">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
};
