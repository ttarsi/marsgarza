'use client';

import { useSyncExternalStore } from 'react';

// Rendered in the browser so the static build never goes stale; the server
// snapshot is empty and the month fills in on hydration.
const monthYear = () => {
  const parts = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long' }).formatToParts(new Date());
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${part('year')} ${part('month')}`.toUpperCase();
};

const subscribe = () => () => {};

export default function MonthYear() {
  const text = useSyncExternalStore(subscribe, monthYear, () => '');
  return <span className="date mono">{text}</span>;
}
