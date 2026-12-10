export default function ProgramsLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading capabilities"
      className="bg-[#f8f8f7] pt-32 pb-20 px-4 sm:px-6 md:px-12 min-h-[75vh]"
    >
      <div className="max-w-[1160px] mx-auto space-y-6 animate-pulse">
        <div className="h-4 w-28 rounded bg-[#d0d0c8]" />
        <div className="h-12 w-2/3 max-w-xl rounded-xl bg-[#d0d0c8]" />
        <div className="space-y-4 pt-6">
          <div className="h-16 rounded-xl bg-[#e3e3dc]" />
          <div className="h-16 rounded-xl bg-[#e3e3dc]" />
          <div className="h-16 rounded-xl bg-[#e3e3dc]" />
        </div>
      </div>
    </div>
  );
}
