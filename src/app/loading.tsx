export default function RootLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="bg-[#f8f8f7] pt-32 pb-20 px-4 sm:px-6 md:px-12 min-h-[75vh]"
    >
      <div className="max-w-[1160px] mx-auto space-y-6 animate-pulse">
        <div className="h-4 w-32 rounded bg-[#d0d0c8]" />
        <div className="h-12 w-3/4 max-w-xl rounded-xl bg-[#d0d0c8]" />
        <div className="h-5 w-2/3 max-w-lg rounded bg-[#e3e3dc]" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="h-52 rounded-2xl bg-[#e3e3dc]" />
          <div className="h-52 rounded-2xl bg-[#e3e3dc]" />
          <div className="h-52 rounded-2xl bg-[#e3e3dc]" />
        </div>
      </div>
    </div>
  );
}
