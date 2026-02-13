import SeatPicker from './components/SeatPicker';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-slate-900 py-8 px-4">
      <main className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-8">
          Seat Picker
        </h1>
        <SeatPicker />
      </main>
    </div>
  );
}
