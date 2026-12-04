import {ExternalLink, GraduationCap, IndianRupee, Layers, Users} from 'lucide-react';
import {UNSTOP_URL} from '../data/hackathon';

export function EligibilitySection() {
  return (
    <section
      id="eligibility"
      className="border-b border-[#e4e4d0] bg-[#ffffeb] py-16 text-[#1a1a1a] sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c8c80]">
            Eligibility &amp; Participation Fee
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#1a1a1a] [text-wrap:balance] sm:text-5xl lg:text-6xl">
            Built for innovators across{' '}
            <em className="font-serif-it text-[#0041ca]">every campus.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4a4a43] sm:text-lg">
            Unleash your creativity, challenge conventional thinking, and transform innovative ideas
            into impactful solutions across two competitive rounds.
          </p>
        </div>

        {/* 3 Neobrutalist .wy-card blocks */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          <article className="flex flex-col justify-between rounded-[22px] border-2 border-[#1a1a1a] bg-white p-7 shadow-[5px_5px_0_#1a1a1a]">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#1a1a1a] bg-[#f0d7ff] text-[#1a1a1a]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                01 · Team Size
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1a1a1a]">
                2–3 members per team
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a4a43] sm:text-base">
                Collaborate in teams of two or three builders and submit your Round 1 working
                prototype and abstract on Unstop.
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-[22px] border-2 border-[#1a1a1a] bg-white p-7 shadow-[5px_5px_0_#1a1a1a]">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#1a1a1a] bg-[#ffa946] text-[#1a1a1a]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                02 · Cross-Campus
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1a1a1a]">
                Inter-college &amp; inter-department
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a4a43] sm:text-base">
                Both inter-college and inter-department teams are allowed. Partner with teammates
                from any campus or stream.
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-[22px] border-2 border-[#1a1a1a] bg-white p-7 shadow-[5px_5px_0_#1a1a1a]">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#1a1a1a] bg-[#ffbcf2] text-[#1a1a1a]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                03 · Open Disciplines
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1a1a1a]">
                All departments welcome
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a4a43] sm:text-base">
                Participants from all departments are welcome—engineering, design, business,
                sciences, and beyond.
              </p>
            </div>
          </article>
        </div>

        {/* Registration & Participation Fee Card + Unstop Link */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-[22px] border-2 border-[#1a1a1a] bg-[#f6f6e0] p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#1a1a1a] bg-white text-[#0041ca]">
                <IndianRupee className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-[#1a1a1a]">
                Registration &amp; Participation Fee
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#e4e4d0] pt-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#034f46]">
                  Round 1 · Free for All
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#1a1a1a]">
                  Free registration and project submission for all participants. Teams not
                  shortlisted pay <strong>no fee</strong>.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#0041ca]">
                  Round 2 · ₹100 per Participant
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#1a1a1a]">
                  Applicable <strong>only to shortlisted finalist teams</strong>. Payment deadline:{' '}
                  <strong className="tabular-nums">31st December 2026</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[22px] border-2 border-[#1a1a1a] bg-[#f0d7ff] p-6 shadow-[5px_5px_0_#1a1a1a]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1a1a1a]/75">
                Official Portal
              </p>
              <p className="font-display mt-1.5 text-lg font-bold text-[#1a1a1a]">
                All registrations &amp; Round 1 submissions run on Unstop.
              </p>
            </div>
            <a
              href={UNSTOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border-2 border-[#1a1a1a] bg-white px-4 text-sm font-bold text-[#1a1a1a] transition-colors hover:bg-[#ffffeb]"
            >
              Go to Unstop Page
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
