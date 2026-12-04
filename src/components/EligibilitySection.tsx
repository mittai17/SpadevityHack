import {ExternalLink, GraduationCap, Layers, Users} from 'lucide-react';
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
            Team Eligibility
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#1a1a1a] [text-wrap:balance] sm:text-5xl lg:text-6xl">
            Built for innovators across{' '}
            <em className="font-serif-it text-[#0041ca]">every campus.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4a4a43] sm:text-lg">
            This hackathon consists of two rounds designed to showcase participants&rsquo;
            innovation, technical capabilities, creativity, and problem-solving skills.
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
                Form a tight, collaborative team of two or three builders before submitting your
                Round 1 prototype and abstract.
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

        {/* Official Unstop Portal Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[20px] border-2 border-[#1a1a1a] bg-[#f6f6e0] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8c8c80]">
              Official Hackathon Portal
            </p>
            <p className="mt-1 text-base font-semibold text-[#1a1a1a]">
              Hosted on Unstop — Register here or view the official Unstop competition page.
            </p>
          </div>
          <a
            href={UNSTOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border-2 border-[#1a1a1a] bg-white px-4 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-[#f0d7ff]"
          >
            Open on Unstop
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
