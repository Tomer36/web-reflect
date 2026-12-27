"use client";

import { useState } from "react";

type Labels = {
  label: string;
  business: string;
  overview: string;
  calendar: string;
  clients: string;
  actions: string;
  home: string;
  settings: string;
  greeting: string;
  day: string;
  today: string;
  next: string;
  waiting: string;
  waitingWho: string;
  allDone: string;
  income: string;
  incomeNote: string;
  agenda: string;
  approved: string;
  approve: string;
  rows: { who: string; what: string }[];
};

// Time, price and whether the booking is already confirmed, in the order of labels.rows.
const ROWS: [string, number, boolean][] = [
  ["10:00", 350, true],
  ["11:30", 400, false],
  ["13:00", 0, true],
  ["14:00", 250, true],
];

const ICONS = {
  overview: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18M9 12h12" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  clients: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.7 3 2.5 3.5 5.2" />
    </>
  ),
  actions: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l3 3 5-6" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
    </>
  ),
};

function Glyph({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

// A small working copy of the clinic dashboard (demo data): approving the
// waiting booking updates the counters, like the real screen.
export function ClinicDemo({ t, mark }: { t: Labels; mark: string }) {
  const [done, setDone] = useState(false);
  const rows = ROWS.map(([time, price, ok], i) => ({ time, price, ok: ok || done, wasWaiting: !ok, ...t.rows[i] }));
  const sum = rows.reduce((total, row) => total + (row.ok ? row.price : 0), 0);
  const side = ["overview", "calendar", "clients", "actions"] as const;
  const bar = [
    ["overview", t.home],
    ["calendar", t.calendar],
    ["clients", t.clients],
    ["actions", t.actions],
    ["settings", t.settings],
  ] as const;

  // Decorative: the business name is written next to it.
  const logo = <span className="cd-mark" aria-hidden="true" style={{ backgroundImage: `url(${mark})` }} />;

  return (
    <div className="cd" role="region" aria-label={t.label}>
      <div className="cd-frame">
        <div className="cd-side">
          <div className="cd-brand">
            {logo}
            <b dir="ltr">{t.business}</b>
          </div>
          {side.map((name, i) => (
            <span key={name} className={i === 0 ? "cd-nav is-on" : "cd-nav"}>
              <Glyph name={name} />
              {t[name]}
            </span>
          ))}
        </div>
        <div className="cd-body">
          <div className="cd-top">
            {logo}
            <b dir="ltr">{t.business}</b>
          </div>
          <div className="cd-main">
            <div className="cd-hello">
              <b>{t.greeting}</b>
              <span>{t.day}</span>
            </div>
            <div className="cd-kpi">
              <div>
                <span>{t.today}</span>
                <b>4</b>
                <span>{t.next}</span>
              </div>
              <div>
                <span>{t.waiting}</span>
                <b aria-live="polite">{done ? 0 : 1}</b>
                <span>{done ? t.allDone : t.waitingWho}</span>
              </div>
              <div className="is-dark">
                <span>{t.income}</span>
                <b dir="ltr">₪{sum.toLocaleString("en-US")}</b>
                <span>{t.incomeNote}</span>
              </div>
            </div>
            <div className="cd-agenda">
              <b className="cd-agenda-title">{t.agenda}</b>
              <ul>
                {rows.map((row) => (
                  <li key={row.time}>
                    <b className="cd-time">{row.time}</b>
                    <span className="cd-who">
                      <b>{row.who}</b>
                      <span>{row.what}</span>
                    </span>
                    {row.ok ? (
                      <span className={row.wasWaiting ? "cd-ok is-new" : "cd-ok"}>{t.approved}</span>
                    ) : (
                      <button type="button" className="cd-btn" onClick={() => setDone(true)}>
                        {t.approve}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="cd-bar">
            {bar.map(([name, label], i) => (
              <span key={name} className={i === 0 ? "is-on" : undefined}>
                <Glyph name={name} />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
