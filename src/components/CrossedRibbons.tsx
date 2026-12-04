const RIBBON_TOP = [
  'Innovate beyond boundaries',
  'Round 1: 5–28 Dec 2026',
  'Working prototype + abstract',
  'No PPT required',
  '2–3 members per team',
];

const RIBBON_BOTTOM = [
  'Build without limits',
  '36-Hour Online Finale',
  '2–3 January 2027',
  'Inter-college teams allowed',
  'Results 17 Jan · 7:00 PM IST',
];

export function CrossedRibbons() {
  return (
    <section
      aria-label="Hackathon Highlights"
      className="relative overflow-hidden bg-[#ffffeb] py-16 sm:py-20"
    >
      <div className="relative flex h-[210px] items-center justify-center sm:h-[230px]">
        {/* Ribbon 2 (Behind, rotated +3deg, Lavender) */}
        <div
          aria-hidden="true"
          className="absolute left-[-10%] top-1/2 flex h-[56px] w-[120%] -translate-y-1/2 rotate-[3.5deg] items-center overflow-hidden border-y-2 border-[#1a1a1a] bg-[#f0d7ff] text-[#1a1a1a]"
        >
          <div className="animate-marquee-rev flex shrink-0 items-center gap-7 whitespace-nowrap pl-7">
            {[...RIBBON_BOTTOM, ...RIBBON_BOTTOM, ...RIBBON_BOTTOM, ...RIBBON_BOTTOM].map(
              (item, idx) => (
                <span key={idx} className="inline-flex items-center gap-7">
                  <span className="text-sm font-bold uppercase tracking-[0.15em]">{item}</span>
                  <i className="h-2 w-2 rounded-full bg-[#1a1a1a]" />
                </span>
              ),
            )}
          </div>
        </div>

        {/* Ribbon 1 (Front, rotated -4deg, Ink Black) */}
        <div
          aria-hidden="true"
          className="absolute left-[-10%] top-1/2 z-10 flex h-[56px] w-[120%] -translate-y-1/2 -rotate-[4deg] items-center overflow-hidden border-y-2 border-[#1a1a1a] bg-[#1a1a1a] text-white shadow-[0_16px_30px_-18px_rgba(0,0,0,0.45)]"
        >
          <div className="animate-marquee flex shrink-0 items-center gap-7 whitespace-nowrap pl-7">
            {[...RIBBON_TOP, ...RIBBON_TOP, ...RIBBON_TOP, ...RIBBON_TOP].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-7">
                <span className="text-sm font-bold uppercase tracking-[0.15em]">{item}</span>
                <i className="h-2 w-2 rounded-full bg-[#f0d7ff]" />
              </span>
            ))}
          </div>
        </div>

        {/* Center Circular Spinning Seal (.why-badge) */}
        <div
          aria-hidden="true"
          className="relative z-20 grid h-[116px] w-[116px] place-items-center rounded-full border-2 border-[#1a1a1a] bg-white shadow-[5px_5px_0_#1a1a1a]"
        >
          <svg
            viewBox="0 0 120 120"
            className="animate-slow-spin absolute inset-0 h-full w-full"
          >
            <defs>
              <path
                id="sealPath"
                d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
              />
            </defs>
            <text className="fill-[#1a1a1a] text-[10.5px] font-bold uppercase tracking-[0.2em]">
              <textPath href="#sealPath" startOffset="0%">
                SPADEVITY · OPEN INNOVATION ·
              </textPath>
            </text>
          </svg>
          <div className="flex h-7 items-center gap-1">
            <i className="animate-wave-1 h-2.5 w-1 rounded-full bg-[#1a1a1a]" />
            <i className="animate-wave-2 h-5 w-1 rounded-full bg-[#0041ca]" />
            <i className="animate-wave-3 h-3.5 w-1 rounded-full bg-[#1a1a1a]" />
            <i className="animate-wave-4 h-7 w-1 rounded-full bg-[#1a1a1a]" />
            <i className="animate-wave-5 h-4 w-1 rounded-full bg-[#0041ca]" />
          </div>
        </div>
      </div>
    </section>
  );
}
