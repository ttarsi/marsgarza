import Link from 'next/link';

// Rendered on the server, so pin the zone: the host runs UTC and would roll the
// month over a few hours early.
const monthYear = (d: Date) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    timeZone: 'America/New_York',
  }).formatToParts(d);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${part('year')} ${part('month')}`.toUpperCase();
};

export default function Header() {
  return (
    <header className="head">
      <div className="head-left">
        <Link href="/" className="title-link">
          <h1 className="title">Mars Garza</h1>
        </Link>
      </div>
      <span className="head-right">
        <span className="date mono">{monthYear(new Date())}</span>
      </span>
    </header>
  );
}
