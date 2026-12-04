import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {LOGO_PATH, UNSTOP_URL} from '../data/hackathon';

const NAV_LINKS = [
  {label: 'Eligibility', href: '#eligibility'},
  {label: 'Rounds', href: '#rounds'},
  {label: 'Timeline', href: '#timeline'},
  {label: 'Statements', href: '#statements'},
  {label: 'FAQ', href: '#faq'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#e4e4d0] bg-[#ffffeb]/92 text-[#1a1a1a] backdrop-blur-md'
          : 'border-b border-[#ffffeb]/12 bg-[#141414]/80 text-[#ffffeb] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-14">
        {/* Zone 1: Spadevity Logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center rounded-lg border border-[#1a1a1a] bg-black px-2.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0041ca]"
          aria-label="Spadevity Hackathon Home"
        >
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
              <span className="font-display text-lg font-bold tracking-tight text-white">
                spadevity
              </span>
            )}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Chapters">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                scrolled
                  ? 'text-[#4a4a43] hover:bg-[#1a1a1a]/6 hover:text-[#1a1a1a]'
                  : 'text-[#ffffeb]/75 hover:bg-[#ffffeb]/10 hover:text-[#ffffeb]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={UNSTOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border-2 border-[#1a1a1a] bg-[#0041ca] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0033a3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0041ca]"
          >
            Register on Unstop
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-2 lg:hidden ${
              scrolled
                ? 'border-[#1a1a1a] bg-white text-[#1a1a1a]'
                : 'border-[#ffffeb]/25 bg-[#1f1f1f] text-[#ffffeb]'
            }`}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[#e4e4d0] bg-[#ffffeb] px-5 py-4 text-[#1a1a1a] lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-sm font-semibold text-[#1a1a1a] hover:bg-[#f6f6e0]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
