import {Calendar, ExternalLink, IndianRupee, Users} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  getNextMilestoneCountdown,
  HERO_VISUAL_PATH,
  UNSTOP_URL,
} from '../data/hackathon';

function padTwo(val: number): string {
  return String(val).padStart(2, '0');
}

export function Hero() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = getNextMilestoneCountdown(nowMs);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#141414] pb-14 pt-28 text-[#ffffeb] sm:pb-20 sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(240,215,255,0.14),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left Copy Column */}
          <div>
            {/* Tilted Lavender Badge matching .wf-badge */}
            <div className="inline-flex -rotate-2 flex-col items-start rounded-2xl bg-[#f0d7ff] px-4 py-3 text-[#1a1a1a] shadow-[6px_6px_0_rgba(255,255,235,0.16)]">
              <span className="text-base font-extrabold uppercase tracking-tight sm:text-lg">
                Spadevity
              </span>
              <span className="font-serif-it text-lg leading-tight">
                × Open Innovation
              </span>
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#34d399] sm:text-sm">
              Round 1: 5–25 Dec 2026 (Free) · Grand Finale: 2–3 Jan 2027
            </p>

            <h1 className="font-display mt-3 text-4xl font-semibold leading-[0.98] tracking-[-0.035em] text-[#ffffeb] [text-wrap:balance] sm:text-6xl lg:text-[4.5rem]">
              Innovate beyond boundaries.{' '}
              <em className="font-serif-it block text-[#f0d7ff]">Build without limits.</em>
            </h1>

            <p className="mt-5 max-w-[34em] text-base leading-relaxed text-[#ffffeb]/80 sm:text-lg">
              Unleash your creativity, challenge conventional thinking, and transform innovative
              ideas into impactful solutions. Compete with talented innovators, showcase your
              skills, and stand a chance to win exciting cash prizes!
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={UNSTOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[54px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl border-2 border-[#1a1a1a] bg-[#f0d7ff] px-6 text-base font-semibold text-[#1a1a1a] shadow-[4px_4px_0_#ffffeb] transition-colors hover:bg-white"
              >
                Register Free on Unstop
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#rounds"
                className="inline-flex h-[54px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#ffffeb]/25 bg-[#1f1f1f] px-5 text-sm font-semibold text-[#ffffeb] transition-colors hover:border-[#f0d7ff] hover:text-[#f0d7ff]"
              >
                Explore Rounds &amp; Prizes
              </a>
            </div>

            {/* 3-Column .wf-facts Row */}
            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#ffffeb]/15 pt-6 sm:grid-cols-3 sm:gap-0">
              <div className="grid grid-cols-[36px_1fr] items-center gap-x-3 sm:pr-5">
                <span className="row-span-2 flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffffeb]/20 bg-[#1e1e1e] text-[#f0d7ff]">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </span>
                <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffffeb]/60">
                  Round 1 Deadline
                </dt>
                <dd className="tabular-nums text-base font-semibold text-[#ffffeb]">
                  25 Dec · 11:59 PM
                </dd>
              </div>

              <div className="grid grid-cols-[36px_1fr] items-center gap-x-3 sm:border-l sm:border-[#ffffeb]/15 sm:px-5">
                <span className="row-span-2 flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffffeb]/20 bg-[#1e1e1e] text-[#ffa946]">
                  <IndianRupee className="h-4 w-4" aria-hidden="true" />
                </span>
                <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffffeb]/60">
                  Cash Prizes
                </dt>
                <dd className="tabular-nums text-base font-semibold text-[#ffffeb]">
                  ₹16,000 + Awards
                </dd>
              </div>

              <div className="grid grid-cols-[36px_1fr] items-center gap-x-3 sm:border-l sm:border-[#ffffeb]/15 sm:pl-5">
                <span className="row-span-2 flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffffeb]/20 bg-[#1e1e1e] text-[#34d399]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffffeb]/60">
                  Team Size
                </dt>
                <dd className="tabular-nums text-base font-semibold text-[#f0d7ff]">
                  2–3 Members
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Visual Showcase + Live Countdown */}
          <div className="flex flex-col">
            <div className="relative overflow-hidden rounded-[24px] border-2 border-[#ffffeb]/25 bg-[#1b1b1b] shadow-[6px_6px_0_#f0d7ff]">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={HERO_VISUAL_PATH}
                    alt="Spadevity Hackathon obsidian sculpture artwork"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="h-full w-full bg-[radial-gradient(circle_at_50%_40%,rgba(240,215,255,0.22),#141414_75%)]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#f0d7ff]">
                      {countdown.label}
                    </span>
                    <span className="tabular-nums text-xs font-medium text-[#ffffeb]/70">
                      {countdown.targetLabel}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-4 gap-3 border-t border-[#ffffeb]/15 pt-4">
                    <div>
                      <div className="font-display tabular-nums text-2xl font-bold text-[#ffffeb] sm:text-3xl">
                        {padTwo(countdown.days)}
                      </div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#ffffeb]/60">
                        Days
                      </div>
                    </div>
                    <div>
                      <div className="font-display tabular-nums text-2xl font-bold text-[#ffffeb] sm:text-3xl">
                        {padTwo(countdown.hours)}
                      </div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#ffffeb]/60">
                        Hours
                      </div>
                    </div>
                    <div>
                      <div className="font-display tabular-nums text-2xl font-bold text-[#ffffeb] sm:text-3xl">
                        {padTwo(countdown.minutes)}
                      </div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#ffffeb]/60">
                        Mins
                      </div>
                    </div>
                    <div>
                      <div className="font-display tabular-nums text-2xl font-bold text-[#ffffeb] sm:text-3xl">
                        {padTwo(countdown.seconds)}
                      </div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#ffffeb]/60">
                        Secs
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ffffeb]/15 bg-[#191919] px-6 py-4 text-xs text-[#ffffeb]/80">
                <span>Result Announcement: 6th January 2027 at 7:00 PM IST</span>
                <span className="font-semibold text-[#34d399]">Round 1 Free · No PPT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
