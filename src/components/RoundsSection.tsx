import {Check, ExternalLink} from 'lucide-react';
import {UNSTOP_URL} from '../data/hackathon';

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
            Begin with an unrestricted working prototype in Round 1. Shortlisted teams advance to
            the 36-hour online Grand Finale.
          </p>
        </div>

        {/* 3 Wispr-style Platform / Stage Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {/* Card 1: Round 1 (Lavender Band) */}
          <article className="flex flex-col overflow-hidden rounded-[22px] border-2 border-[#1a1a1a] bg-white shadow-[6px_6px_0_#1a1a1a]">
            <div className="flex items-center justify-between border-b-2 border-[#1a1a1a] bg-[#f0d7ff] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1a1a1a]">
              <span>Round 01 · Open Innovation</span>
              <span>PF 1 · Online</span>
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
                    5th–28th December 2026
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4a4a43]">
                Open to all participants. Explore any domain, identify real-world challenges, and
                develop innovative solutions without restrictions on problem statements.
              </p>

              <div className="mt-5 border-t border-[#e4e4d0] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                  Submission Requirements
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#1a1a1a]">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>Registration and project submission</span>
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
                <strong className="text-[#1a1a1a]">Shortlisting:</strong> Judged on uniqueness,
                creativity, innovation, and potential impact.
              </p>
            </div>
          </article>

          {/* Card 2: Round 2 (Orange Band) */}
          <article className="flex flex-col overflow-hidden rounded-[22px] border-2 border-[#1a1a1a] bg-white shadow-[6px_6px_0_#1a1a1a]">
            <div className="flex items-center justify-between border-b-2 border-[#1a1a1a] bg-[#ffa946] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1a1a1a]">
              <span>Round 02 · Grand Finale</span>
              <span>PF 2 · 36 Hours</span>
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
                    2nd–3rd January 2027 · Online
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4a4a43]">
                Shortlisted teams advance to an exciting 36-hour online hackathon, tackling
                exclusive problem statements provided by the organizing team.
              </p>

              <div className="mt-5 border-t border-[#e4e4d0] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                  Key Details
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#1a1a1a]">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>
                      Problem statements officially released on this{' '}
                      <a href="#statements" className="font-bold underline decoration-[#0041ca]">
                        Website
                      </a>{' '}
                      on 2nd January 2027
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>Duration: 36 Hours · Mode: Online</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0041ca]" aria-hidden="true" />
                    <span>
                      Evaluated on technical expertise, creativity, teamwork, and problem-solving
                    </span>
                  </li>
                </ul>
              </div>

              <p className="mt-auto border-t border-[#e4e4d0] pt-4 text-xs leading-relaxed text-[#4a4a43]">
                <strong className="text-[#1a1a1a]">Access:</strong> Exclusively for teams
                shortlisted from Round 1.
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
                    17th January 2027 · 7:00 PM IST
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4a4a43]">
                The final results and winners will be officially announced on 17th January 2027 at
                7:00 PM IST following evaluation of all 36-hour Grand Finale builds.
              </p>

              <div className="mt-5 border-t border-[#e4e4d0] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                  Quick Recap
                </p>
                <ol className="mt-3 space-y-2.5 text-sm text-[#1a1a1a]">
                  <li className="flex items-center justify-between border-b border-[#e4e4d0] pb-2">
                    <span className="text-[#4a4a43]">Round 1 Window</span>
                    <span className="tabular-nums font-semibold">5–28 Dec 2026</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-[#e4e4d0] pb-2">
                    <span className="text-[#4a4a43]">Round 2 Online Sprint</span>
                    <span className="tabular-nums font-semibold">2–3 Jan 2027</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[#4a4a43]">Results Live</span>
                    <span className="tabular-nums font-semibold text-[#0041ca]">
                      17 Jan · 7:00 PM IST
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
                Round 1 · 5–28 Dec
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
                Results · 17 Jan 7 PM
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
