import {ExternalLink} from 'lucide-react';
import {useState} from 'react';
import {LOGO_PATH, PS_URL, UNSTOP_URL} from '../data/hackathon';

export function RegistrationSection() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="register" className="bg-[#1a1a1a] pt-16 text-[#ffffeb] sm:pt-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ffffeb]/60">
            Official Registration · Hosted on Unstop
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold leading-[0.95] tracking-[-0.035em] text-[#ffffeb] [text-wrap:balance] sm:text-6xl lg:text-[4.25rem]">
            Ready to build?{' '}
            <em className="font-serif-it text-[#f0d7ff]">Register on Unstop.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#ffffeb]/75 sm:text-base">
            Round 1 registration and project submissions (5th–25th December 2026) are completely
            free and conducted on our official Unstop portal.
          </p>
        </div>

        {/* Wispr .micp-style Callout Card directing to Unstop */}
        <div className="mx-auto mt-10 max-w-[920px] overflow-hidden rounded-[26px] border-2 border-[#ffffeb] bg-[#232323] shadow-[6px_6px_0_#f0d7ff]">
          <div className="flex items-center justify-between border-b-[1.5px] border-[#ffffeb]/15 px-5 py-3.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-[#ffffeb]/50" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#ffffeb]/50" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#ffffeb]/50" />
            </div>
            <span className="text-xs font-semibold text-[#ffffeb]/70">
              unstop.com · Spadevity Hackathon 2026
            </span>
          </div>

          <div className="p-6 text-center sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#34d399]">
              Round 1 Open Innovation · Deadline 25th December 2026, 11:59 PM IST
            </p>
            <h3 className="font-display mx-auto mt-3 max-w-xl text-2xl font-bold leading-snug text-[#ffffeb] sm:text-4xl">
              Submit your working prototype &amp; project abstract on{' '}
              <em className="font-serif-it text-[#f0d7ff]">Unstop.</em>
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#ffffeb]/75">
              2–3 members per team · Inter-college &amp; inter-department teams allowed · Round 1
              Free · No PPT required.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href={UNSTOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[56px] items-center gap-2.5 rounded-full border-2 border-[#1a1a1a] bg-[#f0d7ff] px-8 text-base font-bold text-[#1a1a1a] shadow-[0_0_0_6px_rgba(255,255,255,0.08)] transition-colors hover:bg-white"
              >
                Register Free on Unstop
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Wispr .foot Footer inside .final */}
        <footer className="mt-20 border-t border-[#ffffeb]/15 pb-10 pt-14 text-sm text-[#ffffeb]/70">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_0.9fr_1fr]">
            <div>
              <div className="inline-flex items-center rounded-lg border border-[#ffffeb]/20 bg-black px-2.5 py-1">
                <span className="flex h-7 w-[124px] items-center overflow-hidden">
                  {!logoError ? (
                    <img
                      src={LOGO_PATH}
                      alt="Spadevity"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-[74px] w-auto max-w-none -translate-x-2 object-center"
                    />
                  ) : (
                    <span className="font-display text-lg font-bold text-white">spadevity</span>
                  )}
                </span>
              </div>
              <p className="mt-4 max-w-[26em] leading-relaxed">
                Unleash your creativity, challenge conventional thinking, and transform innovative
                ideas into impactful solutions.
              </p>
              <span className="mt-4 inline-flex h-8 items-center rounded-full border-[1.5px] border-[#ffa946] px-3.5 text-xs font-semibold text-[#ffa946]">
                5 Dec 2026 – 6 Jan 2027 · Online
              </span>
            </div>

            <div className="flex flex-col items-start gap-2.5">
              <b className="mb-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                Sections
              </b>
              <a href="#eligibility" className="transition-colors hover:text-[#f0d7ff]">
                Eligibility &amp; Fees
              </a>
              <a href="#rounds" className="transition-colors hover:text-[#f0d7ff]">
                Rounds
              </a>
              <a href="#rewards" className="transition-colors hover:text-[#f0d7ff]">
                Prizes &amp; Awards
              </a>
              <a href="#timeline" className="transition-colors hover:text-[#f0d7ff]">
                Event Timeline
              </a>
              <a href="#faq" className="transition-colors hover:text-[#f0d7ff]">
                FAQ
              </a>
            </div>

            <div className="flex flex-col items-start gap-2.5">
              <b className="mb-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                Portals &amp; Dates
              </b>
              <a
                href={UNSTOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[#f0d7ff]"
              >
                Register on Unstop Portal
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[#f0d7ff]"
              >
                Problem Statements (spadevity.tech/ps)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <p className="tabular-nums mt-2 text-xs text-[#ffffeb]/55">
                Results: 6th January 2027 · 7:00 PM IST
              </p>
            </div>
          </div>

          {/* Signature Giant .ft-mark Statement */}
          <div className="font-display mt-14 overflow-hidden text-4xl font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-[5.5rem]">
            Innovate beyond boundaries.{' '}
            <em className="font-serif-it text-[#f0d7ff]">Build without limits.</em>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#ffffeb]/15 pt-6 text-xs text-[#ffffeb]/60">
            <span>Spadevity Hackathon 2026</span>
            <a href="#top" className="font-semibold text-white hover:text-[#f0d7ff]">
              Back to top &uarr;
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
