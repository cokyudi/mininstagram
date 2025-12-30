export default function LoadingFallback() {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <div className="animate-spin h-10 w-10 border-4 border-gray-300 border-t-[#EB0A1E] rounded-full"></div>
      <p className="text-gray-500 text-sm">Loading…</p>
    </div>
  );
}