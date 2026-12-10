import React from 'react';

export default function CaseStudiesLoading() {
  return (
    <section
      aria-label="Loading client work"
      className="bg-[#140700] text-[#f8f8f7] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[80vh]"
    >
      <div className="max-w-[1200px] mx-auto animate-pulse space-y-10">
        <div className="space-y-4 pb-8 border-b border-white/12">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="h-12 w-2/3 max-w-xl rounded bg-white/15" />
          <div className="h-4 w-1/2 max-w-md rounded bg-white/10" />
        </div>

        <div className="flex flex-wrap gap-3">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="h-11 w-28 rounded-xl bg-white/10" />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="md:col-span-2 aspect-[16/10] rounded-2xl bg-white/10" />
          <div className="md:col-span-2 aspect-[16/10] rounded-2xl bg-white/10" />
          <div className="md:col-span-2 aspect-[16/10] rounded-2xl bg-white/10" />
          <div className="aspect-[4/3] rounded-2xl bg-white/10" />
          <div className="aspect-[4/3] rounded-2xl bg-white/10" />
        </div>
      </div>
    </section>
  );
}
