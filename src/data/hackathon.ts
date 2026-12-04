export const UNSTOP_URL =
  'https://unstop.com/o/J2oWkzy?lb=useG4aX7&utm_medium=Share&utm_source=spadevit89222&utm_campaign=Online_coding_challenge';

export const LOGO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.58.48_PM_b035425b.jpeg';

export const HERO_VISUAL_PATH =
  '/src/assets/images/hero_spadevity_abstract_1796411408424.jpg';

export interface TimelineItem {
  id: string;
  event: string;
  dateLabel: string;
  detail: string;
  isoTarget: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'reg-opens',
    event: 'Registration Opens',
    dateLabel: '5th December 2026',
    detail: 'Round 1 Open Innovation portal opens for teams of 2–3 members.',
    isoTarget: '2026-12-05T00:00:00+05:30',
  },
  {
    id: 'reg-deadline',
    event: 'Registration & Project Submission Deadline',
    dateLabel: '28th December 2026',
    detail: 'Final cutoff for working prototype links and project abstracts (No PPT required).',
    isoTarget: '2026-12-28T23:59:59+05:30',
  },
  {
    id: 'ps-release',
    event: 'Problem Statement Release',
    dateLabel: '2nd January 2027',
    detail: 'Exclusive Grand Finale problem statements officially released on this website.',
    isoTarget: '2027-01-02T09:00:00+05:30',
  },
  {
    id: 'finale',
    event: 'Grand Finale – 36-Hour Online Hackathon',
    dateLabel: '2nd–3rd January 2027',
    detail: 'Shortlisted teams compete across a continuous 36-hour online build sprint.',
    isoTarget: '2027-01-03T21:00:00+05:30',
  },
  {
    id: 'results',
    event: 'Result Announcement',
    dateLabel: '17th January 2027, 7:00 PM IST',
    detail: 'Final winners and rankings officially announced.',
    isoTarget: '2027-01-17T19:00:00+05:30',
  },
];

export const OPEN_INNOVATION_DOMAINS = [
  'AI & Machine Learning',
  'Developer Tools & Infra',
  'FinTech & Digital Commerce',
  'HealthTech & Accessibility',
  'Climate & Sustainability',
  'EdTech & Learning Systems',
  'Cybersecurity & Privacy',
  'Open Innovation / Other',
] as const;

export interface CountdownState {
  label: string;
  targetLabel: string;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getNextMilestoneCountdown(nowMs: number): CountdownState {
  const milestones = [
    {
      time: Date.parse('2026-12-05T00:00:00+05:30'),
      label: 'Round 1 Opens In',
      targetLabel: '5 Dec 2026 · 12:00 AM IST',
    },
    {
      time: Date.parse('2026-12-28T23:59:59+05:30'),
      label: 'Round 1 Submission Closes In',
      targetLabel: '28 Dec 2026 · 11:59 PM IST',
    },
    {
      time: Date.parse('2027-01-02T09:00:00+05:30'),
      label: 'Grand Finale & Statements Release',
      targetLabel: '2 Jan 2027 · 9:00 AM IST',
    },
    {
      time: Date.parse('2027-01-17T19:00:00+05:30'),
      label: 'Result Announcement In',
      targetLabel: '17 Jan 2027 · 7:00 PM IST',
    },
  ];

  const upcoming = milestones.find((m) => m.time > nowMs) ?? milestones[milestones.length - 1];
  const diff = Math.max(0, upcoming.time - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    label: upcoming.label,
    targetLabel: upcoming.targetLabel,
    days,
    hours,
    minutes,
    seconds,
  };
}
