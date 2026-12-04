import {ExternalLink, Lock} from 'lucide-react';
import {useEffect, useState} from 'react';
import {OPEN_INNOVATION_DOMAINS, PS_URL, UNSTOP_URL} from '../data/hackathon';

interface FaqItem {
  id: string;
  cat: 'eligibility' | 'rounds';
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: '01',
    cat: 'eligibility',
    q: 'What is the team size and eligibility criteria?',
    a: 'Team size must be 2–3 members. Inter-college and inter-department teams are allowed, and participants from all departments are welcome.',
  },
  {
    id: '02',
    cat: 'eligibility',
    q: 'Is there any registration or participation fee?',
    a: 'Round 1 registration and project submission is completely free for all participants. A participation fee of ₹100 per participant applies only to shortlisted finalist teams advancing to Round 2 (to be paid by 31st December 2026). Teams not shortlisted pay nothing.',
  },
  {
    id: '03',
    cat: 'rounds',
    q: 'What do we need to submit in Round 1 (Open Innovation)?',
    a: 'Submit a working project prototype along with a project abstract explaining the problem, proposed solution, and innovation through Unstop by 25th December 2026 at 11:59 PM IST. No PPT submission is required.',
  },
  {
    id: '04',
    cat: 'rounds',
    q: 'When is the Round 1 shortlist announced?',
    a: 'Shortlisted teams qualifying for the Grand Finale will be officially announced on 28th December 2026 at 9:00 PM IST.',
  },
  {
    id: '05',
    cat: 'rounds',
    q: 'When and where are Round 2 problem statements released?',
    a: 'Exclusive Grand Finale problem statements will be officially released on spadevity.tech/ps at the start of the hackathon on 2nd January 2027 at 11:00 AM IST.',
  },
  {
    id: '06',
    cat: 'rounds',
    q: 'What are the Grand Finale timings and result date?',
    a: 'Round 2 runs online for 36 hours from 2nd January 2027 (11:00 AM IST) to 3rd January 2027 (11:00 PM IST). Final results and winners will be announced on 6th January 2027 at 7:00 PM IST. All prizes and certificates are released within 10 days after the event.',
  },
];

export function StatementsAndFaq() {
  const [filter, setFilter] = useState<'all' | 'eligibility' | 'rounds'>('all');
  const [openId, setOpenId] = useState<string>('01');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 60000);
    return () => window.clearInterval(id);
  }, []);

  const releaseMs = Date.parse('2027-01-02T11:00:00+05:30');
  const daysUntilRelease = Math.max(0, Math.ceil((releaseMs - nowMs) / (1000 * 60 * 60 * 24)));

  const visibleFaqs =
    filter === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.cat === filter);

  return (
    <section id="statements" className="bg-[#ffffeb] py-16 text-[#1a1a1a] sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        {/* Problem Statements Release Portal */}
        <div className="rounded-[24px] border-2 border-[#1a1a1a] bg-[#f0d7ff] p-6 shadow-[6px_6px_0_#1a1a1a] sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1a1a1a]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Round 2 Problem Statements · 2nd January 2027, 11:00 AM IST</span>
              </div>
              <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#1a1a1a] sm:text-4xl">
                Official statements release on{' '}
                <em className="font-serif-it text-[#0041ca]">spadevity.tech/ps.</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1a1a1a]/85 sm:text-base">
                For Round 1 (5–25 Dec 2026), explore any Open Innovation domain freely on Unstop.
                For the 36-hour Round 2 Grand Finale (2–3 Jan 2027), exclusive problem statements
                will be officially released on{' '}
                <a
                  href={PS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline decoration-[#0041ca]"
                >
                  https://spadevity.tech/ps
                </a>{' '}
                at 11:00 AM IST on 2nd January 2027.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 rounded-[18px] border-2 border-[#1a1a1a] bg-white px-6 py-4 shadow-[4px_4px_0_#1a1a1a]">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
                  Statement Release
                </div>
                <div className="font-display tabular-nums mt-1 text-3xl font-bold text-[#1a1a1a]">
                  {daysUntilRelease} {daysUntilRelease === 1 ? 'Day' : 'Days'}
                </div>
                <div className="tabular-nums mt-0.5 text-xs font-semibold text-[#0041ca]">
                  2 Jan 2027 · 11:00 AM IST
                </div>
              </div>
              <a
                href={PS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-[#1a1a1a] bg-[#ffffeb] px-3 text-xs font-bold text-[#1a1a1a] transition-colors hover:bg-[#ffa946]"
              >
                Open spadevity.tech/ps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-7 border-t border-[#1a1a1a]/15 pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a]/70">
              Round 1 Open Innovation Domains (Any domain welcome)
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {OPEN_INNOVATION_DOMAINS.map((domain) => (
                <span
                  key={domain}
                  className="rounded-full border-[1.5px] border-[#1a1a1a] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1a1a1a]"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Wispr .fq-wrap Filterable FAQ Section */}
        <div id="faq" className="mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c8c80]">FAQ</p>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#1a1a1a] sm:text-5xl">
              A few answers, <em className="font-serif-it text-[#0041ca]">before</em> you ask.
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-[1120px] grid-cols-1 items-start gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
            {/* Sticky Sidebar (.fq-side) */}
            <aside className="grid gap-5 lg:sticky lg:top-24">
              <div className="grid gap-2" role="tablist" aria-label="Filter questions">
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'all'}
                  onClick={() => setFilter('all')}
                  className={`flex h-[52px] items-center justify-between rounded-[14px] border-[1.5px] px-4 text-left text-sm font-semibold transition-all ${
                    filter === 'all'
                      ? 'border-[#1a1a1a] bg-white text-[#1a1a1a] shadow-[4px_4px_0_#1a1a1a]'
                      : 'border-transparent text-[#8c8c80] hover:bg-[#f6f6e0] hover:text-[#1a1a1a]'
                  }`}
                >
                  <span>All questions</span>
                  <b
                    className={`grid h-6 min-w-[28px] place-items-center rounded-full text-xs font-bold ${
                      filter === 'all'
                        ? 'bg-[#f0d7ff] text-[#1a1a1a]'
                        : 'bg-[#f6f6e0] text-[#8c8c80]'
                    }`}
                  >
                    {FAQ_ITEMS.length}
                  </b>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'rounds'}
                  onClick={() => setFilter('rounds')}
                  className={`flex h-[52px] items-center justify-between rounded-[14px] border-[1.5px] px-4 text-left text-sm font-semibold transition-all ${
                    filter === 'rounds'
                      ? 'border-[#1a1a1a] bg-white text-[#1a1a1a] shadow-[4px_4px_0_#1a1a1a]'
                      : 'border-transparent text-[#8c8c80] hover:bg-[#f6f6e0] hover:text-[#1a1a1a]'
                  }`}
                >
                  <span>Rounds &amp; submissions</span>
                  <b
                    className={`grid h-6 min-w-[28px] place-items-center rounded-full text-xs font-bold ${
                      filter === 'rounds'
                        ? 'bg-[#f0d7ff] text-[#1a1a1a]'
                        : 'bg-[#f6f6e0] text-[#8c8c80]'
                    }`}
                  >
                    {FAQ_ITEMS.filter((i) => i.cat === 'rounds').length}
                  </b>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'eligibility'}
                  onClick={() => setFilter('eligibility')}
                  className={`flex h-[52px] items-center justify-between rounded-[14px] border-[1.5px] px-4 text-left text-sm font-semibold transition-all ${
                    filter === 'eligibility'
                      ? 'border-[#1a1a1a] bg-white text-[#1a1a1a] shadow-[4px_4px_0_#1a1a1a]'
                      : 'border-transparent text-[#8c8c80] hover:bg-[#f6f6e0] hover:text-[#1a1a1a]'
                  }`}
                >
                  <span>Eligibility &amp; fees</span>
                  <b
                    className={`grid h-6 min-w-[28px] place-items-center rounded-full text-xs font-bold ${
                      filter === 'eligibility'
                        ? 'bg-[#f0d7ff] text-[#1a1a1a]'
                        : 'bg-[#f6f6e0] text-[#8c8c80]'
                    }`}
                  >
                    {FAQ_ITEMS.filter((i) => i.cat === 'eligibility').length}
                  </b>
                </button>
              </div>

              <div className="rounded-[20px] border-[1.5px] border-[#e4e4d0] bg-[#f6f6e0] p-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#1a1a1a]">
                  Official Listing
                </h3>
                <p className="mt-1.5 text-sm text-[#4a4a43]">
                  Register your team and submit Round 1 directly on Unstop.
                </p>
                <a
                  href={UNSTOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 border-b-[1.5px] border-[#1a1a1a] pb-0.5 text-sm font-bold text-[#1a1a1a] transition-colors hover:border-[#0041ca] hover:text-[#0041ca]"
                >
                  Visit Unstop Portal
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </aside>

            {/* Accordion List (.fq) */}
            <div className="grid gap-3">
              {visibleFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-[18px] border-[1.5px] bg-white transition-all ${
                      isOpen
                        ? 'border-[#1a1a1a] shadow-[5px_5px_0_#1a1a1a]'
                        : 'border-[#e4e4d0] hover:border-[#bdbdb8]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      className="grid w-full grid-cols-[40px_1fr_32px] items-center gap-3 px-5 py-5 text-left"
                    >
                      <span
                        className={`tabular-nums text-xs font-bold tracking-wider ${
                          isOpen ? 'text-[#1a1a1a]' : 'text-[#8c8c80]'
                        }`}
                      >
                        {item.id}
                      </span>
                      <span className="font-display text-lg font-semibold tracking-tight text-[#1a1a1a] sm:text-xl">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[#1a1a1a] transition-colors ${
                          isOpen ? 'bg-[#f0d7ff]' : 'bg-white'
                        }`}
                      >
                        <span className="h-[2px] w-3 bg-[#1a1a1a]" />
                        <span
                          className={`absolute h-3 w-[2px] bg-[#1a1a1a] transition-transform ${
                            isOpen ? 'scale-y-0' : 'scale-y-100'
                          }`}
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-6 pl-[68px] pr-10 text-sm leading-relaxed text-[#4a4a43] sm:text-base">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
