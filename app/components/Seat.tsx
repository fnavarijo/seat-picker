'use client';

import { Seat as SeatType } from './types';

interface SeatProps {
  seat: SeatType;
  onClick: (id: string) => void;
}

export default function Seat({ seat, onClick }: SeatProps) {
  const { id, status } = seat;

  const isInteractive = status === 'available' || status === 'selected';

  // Determine styling based on seat status
  const getStatusStyles = () => {
    switch (status) {
      case 'available':
        return 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200';
      case 'selected':
        return 'bg-emerald-500 dark:bg-emerald-600 hover:bg-emerald-600 dark:hover:bg-emerald-700 text-white shadow-lg';
      case 'occupied':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 cursor-not-allowed';
      case 'disabled':
        return 'bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50';
      default:
        return '';
    }
  };

  const handleClick = () => {
    if (isInteractive) {
      onClick(id);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={!isInteractive}
      aria-label={`Seat ${id}`}
      aria-pressed={status === 'selected'}
      className={`
        w-20 h-20 sm:w-16 sm:h-16
        rounded-lg
        font-semibold
        text-lg
        transition-all
        duration-200
        focus:outline-none
        focus:ring-2
        focus:ring-emerald-500
        focus:ring-offset-2
        dark:focus:ring-offset-slate-900
        ${getStatusStyles()}
      `}
    >
      {id}
    </button>
  );
}
