export default function ContactLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading contact desk"
      className="bg-white pt-32 pb-20 px-4 sm:px-6 md:px-12 min-h-[75vh]"
    >
      <div className="max-w-[1160px] mx-auto space-y-6 animate-pulse">
        <div className="h-4 w-36 rounded bg-border" />
        <div className="h-12 w-2/3 max-w-lg rounded-xl bg-border" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          <div className="lg:col-span-8 h-96 rounded-2xl bg-border" />
          <div className="lg:col-span-4 h-72 rounded-2xl bg-border" />
        </div>
      </div>
    </div>
  );
}
