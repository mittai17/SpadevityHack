import {Check, ExternalLink} from 'lucide-react';
import {PS_URL, UNSTOP_URL} from '../data/hackathon';

export function RoundsSection() {
  return (
    <section id="rounds" className="bg-[#ffffeb] py-16 text-[#1a1a1a] sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c8c80]">
            Rounds &amp; Format
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#1a1a1a] [text-wrap:balance] sm:text-5xl lg:text-6xl">
            Two rounds, <em className="font-serif-it text-[#0041ca]">clearly</em> laid out.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4a4a43] sm:text-lg">
            Start with a free Open Innovation prototype on Unstop. Shortlisted teams advance to
            the 36-hour online Grand Finale.
          </p>
        </div>

        {/* 3 Wispr-style Platform / Stage Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {/* Card 1: Round 1 (Lavender Band) */}
          <article className="flex flex-col overflow-hidden rounded-[22px] border-2 border-[#1a1a1a] bg-white shadow-[6px_6px_0_#1a1a1a]">
            <div className="flex items-center justify-between border-b-2 border-[#1a1a1a] bg-[#f0d7ff] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1a1a1a]">
              <span>Round 01 · Open Innovation</span>
              <span>Free · Unstop</span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-[#1a1a1a]">
                  01
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight text-[#1a1a1a]">
                    Open Innovation
                  </h3>
                  <p className="tabular-nums mt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#4a4a43]">
                    5th–25th December 2026
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4a4a43]">
                Open to all participants. Explore any domain, identify real-world challenges, and
                submit innovative solutions through Unstop without problem statement restrictions.
              </p>

              <div className="mt-5 border-t border-[#e4e4d0] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                  Submission Requirements
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#1a1a1a]">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>Free registration and project submission on Unstop</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>Working project prototype</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>
                      Project abstract explaining problem, proposed solution, and innovation
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#034f46]" aria-hidden="true" />
                    <span className="font-bold text-[#034f46]">No PPT submission is required</span>
                  </li>
                </ul>
              </div>

              <p className="mt-auto border-t border-[#e4e4d0] pt-4 text-xs leading-relaxed text-[#4a4a43]">
                <strong className="text-[#1a1a1a]">Deadline:</strong> 25 Dec 2026, 11:59 PM IST ·{' '}
                <strong className="text-[#1a1a1a]">Shortlist:</strong> 28 Dec 2026, 9:00 PM IST.
              </p>
            </div>
          </article>

          {/* Card 2: Round 2 (Orange Band) */}
          <article className="flex flex-col overflow-hidden rounded-[22px] border-2 border-[#1a1a1a] bg-white shadow-[6px_6px_0_#1a1a1a]">
            <div className="flex items-center justify-between border-b-2 border-[#1a1a1a] bg-[#ffa946] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1a1a1a]">
              <span>Round 02 · Grand Finale</span>
              <span>36 Hours · Online</span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-[#1a1a1a]">
                  02
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight text-[#1a1a1a]">
                    Grand Finale
                  </h3>
                  <p className="tabular-nums mt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#4a4a43]">
                    2nd–3rd January 2027
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4a4a43]">
                Shortlisted teams participate in a 36-hour online hackathon tackling exclusive
                problem statements provided by the organizing team.
              </p>

              <div className="mt-5 border-t border-[#e4e4d0] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                  Schedule &amp; Rules
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#1a1a1a]">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span className="tabular-nums">
                      2nd Jan 2027, 11:00 AM IST &rarr; 3rd Jan 2027, 11:00 PM IST
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>
                      Problem statements released at start on{' '}
                      <a
                        href={PS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#0041ca] underline"
                      >
                        spadevity.tech/ps
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>
                      Finalist fee: ₹100 per member (pay by 31st December 2026)
                    </span>
                  </li>
                </ul>
              </div>

              <p className="mt-auto border-t border-[#e4e4d0] pt-4 text-xs leading-relaxed text-[#4a4a43]">
                <strong className="text-[#1a1a1a]">Judging:</strong> Technical expertise,
                creativity, teamwork, and problem-solving abilities.
              </p>
            </div>
          </article>

          {/* Card 3: Results (Cobalt Blue Band) */}
          <article className="flex flex-col overflow-hidden rounded-[22px] border-2 border-[#1a1a1a] bg-white shadow-[6px_6px_0_#1a1a1a]">
            <div className="flex items-center justify-between border-b-2 border-[#1a1a1a] bg-[#0041ca] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              <span>Stage 03 · Results</span>
              <span>IST · Official</span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-[#1a1a1a]">
                  03
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight text-[#1a1a1a]">
                    Result Announcement
                  </h3>
                  <p className="tabular-nums mt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#0041ca]">
                    6th January 2027 · 7:00 PM IST
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4a4a43]">
                Final results, cash prize winners, and Special Recognition Awardees will be
                officially announced on 6th January 2027 at 7:00 PM IST.
              </p>

              <div className="mt-5 border-t border-[#e4e4d0] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                  Key Checkpoints
                </p>
                <ol className="mt-3 space-y-2.5 text-sm text-[#1a1a1a]">
                  <li className="flex items-center justify-between border-b border-[#e4e4d0] pb-2">
                    <span className="text-[#4a4a43]">Round 1 Cutoff</span>
                    <span className="tabular-nums font-semibold">25 Dec · 11:59 PM</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-[#e4e4d0] pb-2">
                    <span className="text-[#4a4a43]">Shortlist / Payment</span>
                    <span className="tabular-nums font-semibold">28 Dec / 31 Dec</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[#4a4a43]">Results Live</span>
                    <span className="tabular-nums font-semibold text-[#0041ca]">
                      6 Jan · 7:00 PM IST
                    </span>
                  </li>
                </ol>
              </div>

              <div className="mt-auto border-t border-[#e4e4d0] pt-4">
                <a
                  href={UNSTOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border-2 border-[#1a1a1a] bg-[#f0d7ff] text-sm font-bold text-[#1a1a1a] transition-colors hover:bg-[#e6c4fa]"
                >
                  Register on Unstop
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Wispr .gx-prog horizontal track bar */}
        <div className="mt-12 hidden items-center gap-4 px-2 sm:flex">
          <span className="tabular-nums text-xs font-bold text-[#8c8c80]">01</span>
          <div className="relative h-[2px] flex-1 bg-[#e4e4d0]">
            <div className="absolute inset-y-0 left-0 w-1/3 bg-[#1a1a1a]" />
            <div className="absolute -top-6 left-0 flex flex-col items-start">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a]">
                Round 1 · 5–25 Dec
              </span>
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#1a1a1a] bg-[#f0d7ff]" />
            </div>
            <div className="absolute -top-6 left-1/2 flex -translate-x-1/2 flex-col items-center">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                Round 2 · 2–3 Jan
              </span>
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#1a1a1a] bg-[#ffa946]" />
            </div>
            <div className="absolute -top-6 right-0 flex flex-col items-end">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                Results · 6 Jan 7 PM
              </span>
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#1a1a1a] bg-[#0041ca]" />
            </div>
          </div>
          <span className="tabular-nums text-xs font-bold text-[#8c8c80]">03</span>
        </div>
      </div>
    </section>
  );
}
