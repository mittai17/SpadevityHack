export const UNSTOP_URL =
  'https://unstop.com/o/J2oWkzy?lb=useG4aX7&utm_medium=Share&utm_source=spadevit89222&utm_campaign=Online_coding_challenge';

export const PS_URL = 'https://spadevity.tech/ps';

export const LOGO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.58.48_PM_b035425b.jpeg';

export const HERO_VISUAL_PATH =
  '/src/assets/images/hero_spadevity_abstract_1796411408424.jpg';

export interface TimelineItem {
  id: string;
  event: string;
  dateLabel: string;
  shortDate: string;
  detail: string;
  isoTarget: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'reg-opens',
    event: 'Registration Opens',
    dateLabel: '5th December 2026',
    shortDate: '5 Dec',
    detail: 'Free Round 1 registration and project submission opens on Unstop for teams of 2–3 members.',
    isoTarget: '2026-12-05T00:00:00+05:30',
  },
  {
    id: 'reg-deadline',
    event: 'Registration & Project Submission Deadline',
    dateLabel: '25th December 2026, 11:59 PM IST',
    shortDate: '25 Dec',
    detail: 'Final cutoff on Unstop for working prototype & project abstract (No PPT required).',
    isoTarget: '2026-12-25T23:59:59+05:30',
  },
  {
    id: 'shortlist',
    event: 'Shortlisted Teams Announcement',
    dateLabel: '28th December 2026, 9:00 PM IST',
    shortDate: '28 Dec',
    detail: 'Teams qualifying for the Round 2 Grand Finale are officially announced.',
    isoTarget: '2026-12-28T21:00:00+05:30',
  },
  {
    id: 'payment-deadline',
    event: 'Finalist Payment Deadline',
    dateLabel: '31st December 2026',
    shortDate: '31 Dec',
    detail: 'Shortlisted finalist teams complete ₹100 per participant fee to confirm their slot.',
    isoTarget: '2026-12-31T23:59:59+05:30',
  },
  {
    id: 'ps-release',
    event: 'Problem Statement Release',
    dateLabel: '2nd January 2027, 11:00 AM IST',
    shortDate: '2 Jan · 11 AM',
    detail: 'Exclusive Grand Finale problem statements officially released on spadevity.tech/ps.',
    isoTarget: '2027-01-02T11:00:00+05:30',
  },
  {
    id: 'finale-begins',
    event: 'Grand Finale Begins',
    dateLabel: '2nd January 2027, 11:00 AM IST',
    shortDate: '2 Jan · Start',
    detail: '36-hour online hackathon kicks off for shortlisted finalist teams.',
    isoTarget: '2027-01-02T11:00:00+05:30',
  },
  {
    id: 'finale-ends',
    event: 'Grand Finale Ends',
    dateLabel: '3rd January 2027, 11:00 PM IST',
    shortDate: '3 Jan · 11 PM',
    detail: 'Final working solution submissions close after 36 consecutive hours.',
    isoTarget: '2027-01-03T23:00:00+05:30',
  },
  {
    id: 'results',
    event: 'Result Announcement',
    dateLabel: '6th January 2027, 7:00 PM IST',
    shortDate: '6 Jan · 7 PM',
    detail: 'Winners, cash prizes, and special recognition awards officially announced.',
    isoTarget: '2027-01-06T19:00:00+05:30',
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
      time: Date.parse('2026-12-25T23:59:59+05:30'),
      label: 'Round 1 Submission Closes In',
      targetLabel: '25 Dec 2026 · 11:59 PM IST',
    },
    {
      time: Date.parse('2026-12-28T21:00:00+05:30'),
      label: 'Shortlist Announcement In',
      targetLabel: '28 Dec 2026 · 9:00 PM IST',
    },
    {
      time: Date.parse('2026-12-31T23:59:59+05:30'),
      label: 'Finalist Payment Deadline In',
      targetLabel: '31 Dec 2026 · 11:59 PM IST',
    },
    {
      time: Date.parse('2027-01-02T11:00:00+05:30'),
      label: 'Grand Finale & Statements Release',
      targetLabel: '2 Jan 2027 · 11:00 AM IST',
    },
    {
      time: Date.parse('2027-01-03T23:00:00+05:30'),
      label: 'Grand Finale Ends In',
      targetLabel: '3 Jan 2027 · 11:00 PM IST',
    },
    {
      time: Date.parse('2027-01-06T19:00:00+05:30'),
      label: 'Result Announcement In',
      targetLabel: '6 Jan 2027 · 7:00 PM IST',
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
