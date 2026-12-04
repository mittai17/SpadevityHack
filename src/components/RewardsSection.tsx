import {Award, Check, HeartHandshake, Sparkles, Trophy} from 'lucide-react';

export function RewardsSection() {
  return (
    <section
      id="rewards"
      className="border-t border-[#e4e4d0] bg-[#ffffeb] py-16 text-[#1a1a1a] sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c8c80]">
            Prizes, Rewards &amp; Certificates
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#1a1a1a] [text-wrap:balance] sm:text-5xl lg:text-6xl">
            Build something that matters.{' '}
            <em className="font-serif-it text-[#0041ca]">Win big.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4a4a43] sm:text-lg">
            Win exciting cash prizes, official participation certificates for all shortlisted
            finalists, and three Special Recognition Awards.
          </p>
        </div>

        {/* Wispr .pr-total Banner */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[22px] border-2 border-[#1a1a1a] bg-[#ffa946] px-7 py-6 shadow-[6px_6px_0_#1a1a1a] sm:flex-row">
          <div className="flex items-baseline gap-3">
            <b className="font-display tabular-nums text-4xl font-bold tracking-[-0.04em] text-[#1a1a1a] sm:text-5xl">
              ₹16,000
            </b>
            <span className="text-sm font-bold uppercase tracking-[0.1em] text-[#1a1a1a]/80">
              Cash Prize Pool
            </span>
          </div>
          <p className="text-center text-sm font-semibold text-[#1a1a1a] sm:text-right">
            Plus 3 Special Recognition Awards &amp; Official Finalist Certificates
          </p>
        </div>

        {/* Wispr .pr-grid (3 Top Cash Prize Cards) */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* 1st Prize */}
          <article className="relative flex flex-col gap-3 rounded-[20px] border-2 border-[#1a1a1a] bg-white p-6 shadow-[5px_5px_0_#1a1a1a]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0041ca]">
                1st Prize
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1a1a1a] bg-[#f0d7ff] text-[#1a1a1a]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <div className="font-display tabular-nums text-4xl font-bold tracking-[-0.04em] text-[#1a1a1a] sm:text-5xl">
              ₹8,000
            </div>
            <ul className="mt-2 space-y-2 text-sm text-[#4a4a43]">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1a1a1a]" aria-hidden="true" />
                <span>Cash reward for outstanding performance</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1a1a1a]" aria-hidden="true" />
                <span>Official Winner Certificate</span>
              </li>
            </ul>
            <p className="mt-auto border-t border-[#e4e4d0] pt-3 text-xs font-medium text-[#8c8c80]">
              Top Grand Finale rank
            </p>
          </article>

          {/* 2nd Prize */}
          <article className="relative flex flex-col gap-3 rounded-[20px] border-[1.5px] border-[#e4e4d0] bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                2nd Prize
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-[#1a1a1a] bg-[#f6f6e0] text-[#1a1a1a]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <div className="font-display tabular-nums text-4xl font-bold tracking-[-0.04em] text-[#1a1a1a] sm:text-5xl">
              ₹5,000
            </div>
            <ul className="mt-2 space-y-2 text-sm text-[#4a4a43]">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1a1a1a]" aria-hidden="true" />
                <span>Cash reward for technical excellence</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1a1a1a]" aria-hidden="true" />
                <span>Official Runner-Up Certificate</span>
              </li>
            </ul>
            <p className="mt-auto border-t border-[#e4e4d0] pt-3 text-xs font-medium text-[#8c8c80]">
              Second-highest Grand Finale score
            </p>
          </article>

          {/* 3rd Prize */}
          <article className="relative flex flex-col gap-3 rounded-[20px] border-[1.5px] border-[#e4e4d0] bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                3rd Prize
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-[#1a1a1a] bg-[#f6f6e0] text-[#1a1a1a]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <div className="font-display tabular-nums text-4xl font-bold tracking-[-0.04em] text-[#1a1a1a] sm:text-5xl">
              ₹3,000
            </div>
            <ul className="mt-2 space-y-2 text-sm text-[#4a4a43]">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1a1a1a]" aria-hidden="true" />
                <span>Cash reward for innovation</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1a1a1a]" aria-hidden="true" />
                <span>Official 3rd Place Certificate</span>
              </li>
            </ul>
            <p className="mt-auto border-t border-[#e4e4d0] pt-3 text-xs font-medium text-[#8c8c80]">
              Third-highest Grand Finale score
            </p>
          </article>
        </div>

        {/* Special Recognition Awards (3 special prizes) */}
        <div className="mt-6 overflow-hidden rounded-[20px] border-2 border-[#1a1a1a] bg-[#f6f6e0]">
          <div className="border-b-2 border-[#1a1a1a] bg-[#f0d7ff] px-6 py-3">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1a1a1a]">
              Special Recognition Awards · 3 Category Prizes
            </span>
          </div>
          <div className="grid grid-cols-1 divide-y divide-[#e4e4d0] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a]">
                <Sparkles className="h-4 w-4 text-[#0041ca]" aria-hidden="true" />
                <span>Best Innovation Award</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a43]">
                Recognizing the most unique, creative, and innovative solution.
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a]">
                <Award className="h-4 w-4 text-[#0041ca]" aria-hidden="true" />
                <span>Best All-Girls Team Award</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a43]">
                Recognizing outstanding performance by an all-girls team and encouraging women in
                technology.
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a]">
                <HeartHandshake className="h-4 w-4 text-[#0041ca]" aria-hidden="true" />
                <span>Best Social Impact Award</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a43]">
                Recognizing a solution that addresses meaningful societal challenges and creates a
                positive impact on communities.
              </p>
            </div>
          </div>
        </div>

        {/* Participation Certificate + Disbursement Footnote */}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-[16px] border-[1.5px] border-[#e4e4d0] bg-white px-6 py-4 text-sm sm:flex-row sm:items-center">
          <div>
            <strong className="font-bold text-[#1a1a1a]">Participation Certificates:</strong>{' '}
            <span className="text-[#4a4a43]">
              All members of shortlisted finalist teams will receive official certificates of
              participation.
            </span>
          </div>
          <span className="shrink-0 text-xs font-semibold text-[#8c8c80]">
            * All prizes &amp; certificates released within 10 days after event
          </span>
        </div>
      </div>
    </section>
  );
}
