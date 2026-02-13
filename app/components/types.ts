// Type definitions for the Seat Picker component

export type SeatStatus = 'available' | 'selected' | 'occupied' | 'disabled';

export interface Seat {
  id: string;
  row: string;
  column: number;
  status: SeatStatus;
}
