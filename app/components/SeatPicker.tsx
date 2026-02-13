'use client';

import { useState } from 'react';
import Seat from './Seat';
import { Seat as SeatType } from './types';

export default function SeatPicker() {
  // Initialize seats with a mix of statuses
  const [seats, setSeats] = useState<SeatType[]>([
    { id: 'A1', row: 'A', column: 1, status: 'available' },
    { id: 'A2', row: 'A', column: 2, status: 'available' },
    { id: 'B1', row: 'B', column: 1, status: 'occupied' },
    { id: 'B2', row: 'B', column: 2, status: 'available' },
    { id: 'C1', row: 'C', column: 1, status: 'available' },
    { id: 'C2', row: 'C', column: 2, status: 'disabled' },
    { id: 'D1', row: 'D', column: 1, status: 'available' },
    { id: 'D2', row: 'D', column: 2, status: 'available' },
    { id: 'E1', row: 'E', column: 1, status: 'available' },
    { id: 'E2', row: 'E', column: 2, status: 'occupied' },
    { id: 'F1', row: 'F', column: 1, status: 'available' },
    { id: 'F2', row: 'F', column: 2, status: 'available' },
  ]);

  // Handle seat selection toggle
  const handleSeatClick = (id: string) => {
    setSeats((prevSeats) =>
      prevSeats.map((seat) => {
        if (seat.id === id) {
          // Toggle between available and selected
          if (seat.status === 'available') {
            return { ...seat, status: 'selected' };
          } else if (seat.status === 'selected') {
            return { ...seat, status: 'available' };
          }
        }
        return seat;
      })
    );
  };

  // Get selected seats for the summary
  const selectedSeats = seats.filter((seat) => seat.status === 'selected');
  const selectedSeatIds = selectedSeats.map((seat) => seat.id).join(', ');
  const hasSelection = selectedSeats.length > 0;

  // Handle confirm button click
  const handleConfirm = () => {
    console.log('Selected seats:', selectedSeats.map((seat) => seat.id));
  };

  return (
    <div className="w-full max-w-md mx-auto p-6">
      {/* Seat Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {seats.map((seat) => (
          <Seat key={seat.id} seat={seat} onClick={handleSeatClick} />
        ))}
      </div>

      {/* Selection Summary */}
      <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Selected Seats
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          {hasSelection ? (
            <>
              {selectedSeatIds} ({selectedSeats.length}{' '}
              {selectedSeats.length === 1 ? 'seat' : 'seats'})
            </>
          ) : (
            'No seats selected'
          )}
        </p>
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleConfirm}
        disabled={!hasSelection}
        className={`
          w-full
          py-3
          px-6
          rounded-lg
          font-semibold
          text-white
          transition-all
          duration-200
          ${
            hasSelection
              ? 'bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-700 shadow-md hover:shadow-lg'
              : 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed opacity-50'
          }
        `}
      >
        Confirm Selection
      </button>

      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
          Legend
        </h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600"></div>
            <span className="text-slate-600 dark:text-slate-400">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-emerald-500 dark:bg-emerald-600"></div>
            <span className="text-slate-600 dark:text-slate-400">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-800"></div>
            <span className="text-slate-600 dark:text-slate-400">Occupied</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 opacity-50"></div>
            <span className="text-slate-600 dark:text-slate-400">Disabled</span>
          </div>
        </div>
      </div>
    </div>
  );
}
