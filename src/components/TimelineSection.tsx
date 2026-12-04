import {useState} from 'react';
import {TIMELINE_ITEMS} from '../data/hackathon';

export function TimelineSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeItem = TIMELINE_ITEMS[selectedIdx];

  return (
    <section
      id="timeline"
      className="border-b border-[#e4e4d0] bg-[#ffffeb] py-16 text-[#1a1a1a] sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c8c80]">
            Schedule &amp; Deadlines
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#1a1a1a] [text-wrap:balance] sm:text-5xl lg:text-6xl">
            Every key date, <em className="font-serif-it text-[#0041ca]">on one track.</em>
          </h2>
        </div>

        {/* Wispr .sch Interactive Rail Card */}
        <div className="mt-12 rounded-[24px] border-2 border-[#1a1a1a] bg-white p-6 shadow-[6px_6px_0_#1a1a1a] sm:p-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="tabular-nums text-xs font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                Milestone {String(selectedIdx + 1).padStart(2, '0')} of 05 ·{' '}
                {activeItem.dateLabel}
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1a1a1a] sm:text-4xl">
                <span className="rounded-md bg-[#f0d7ff] px-2 py-0.5">{activeItem.event}</span>
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#4a4a43] sm:text-base">
                {activeItem.detail}
              </p>
            </div>
            <span className="hidden text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80] md:inline">
              Select a milestone node
            </span>
          </div>

          {/* Horizontal Interactive Milestone Rail */}
          <div className="mt-10 hidden md:block">
            <div className="relative mx-6 my-12 h-16">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#e4e4d0]"
              />
              <div
                aria-hidden="true"
                className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-[#1a1a1a] transition-all duration-300"
                style={{width: `${(selectedIdx / (TIMELINE_ITEMS.length - 1)) * 100}%`}}
              />

              <div className="relative z-10 flex h-full items-center justify-between">
                {TIMELINE_ITEMS.map((item, idx) => {
                  const isActive = idx === selectedIdx;
                  const isPast = idx < selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className="group relative flex flex-col items-center focus-visible:outline-none"
                      aria-current={isActive ? 'step' : undefined}
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#1a1a1a] transition-transform group-hover:scale-110 ${
                          isActive
                            ? 'scale-125 bg-[#0041ca] shadow-[0_0_0_4px_#f0d7ff]'
                            : isPast
                              ? 'bg-[#1a1a1a]'
                              : 'bg-white'
                        }`}
                      />
                      <span className="tabular-nums mt-3 whitespace-nowrap text-xs font-bold text-[#1a1a1a]">
                        {item.dateLabel.replace(', 7:00 PM IST', '')}
                      </span>
                      <span className="mt-0.5 max-w-[140px] truncate text-[11px] font-medium text-[#4a4a43]">
                        {item.event}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Clean Tabular Event Timeline Table */}
          <div className="mt-8 overflow-hidden rounded-[16px] border-2 border-[#1a1a1a]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#1a1a1a] bg-[#f6f6e0]">
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1a1a1a]"
                  >
                    Event
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1a1a1a] sm:text-right"
                  >
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e4d0] bg-white">
                {TIMELINE_ITEMS.map((item, idx) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`cursor-pointer transition-colors ${
                      idx === selectedIdx ? 'bg-[#f0d7ff]/35' : 'hover:bg-[#ffffeb]'
                    }`}
                  >
                    <td className="px-5 py-4">
                      <div className="font-display text-base font-bold text-[#1a1a1a]">
                        {item.event}
                      </div>
                      <p className="mt-0.5 text-xs text-[#4a4a43]">{item.detail}</p>
                    </td>
                    <td className="tabular-nums whitespace-nowrap px-5 py-4 text-sm font-bold text-[#0041ca] sm:text-right">
                      {item.dateLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
