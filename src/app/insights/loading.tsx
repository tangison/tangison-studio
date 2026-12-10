export default function InsightsLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading insights"
      className="bg-[#f8f8f7] pt-32 pb-20 px-4 sm:px-6 md:px-12 min-h-[75vh]"
    >
      <div className="max-w-[1160px] mx-auto space-y-6 animate-pulse">
        <div className="h-4 w-24 rounded bg-[#d0d0c8]" />
        <div className="h-12 w-1/2 max-w-md rounded-xl bg-[#d0d0c8]" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          <div className="h-72 rounded-2xl bg-[#e3e3dc]" />
          <div className="h-72 rounded-2xl bg-[#e3e3dc]" />
        </div>
      </div>
    </div>
  );
}
