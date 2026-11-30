import Link from 'next/link';
import MonthYear from './MonthYear';

export default function Header() {
  return (
    <header className="head">
      <div className="head-left">
        <Link href="/" className="title-link">
          <h1 className="title">Mars Garza</h1>
        </Link>
      </div>
      <span className="head-right">
        <MonthYear />
      </span>
    </header>
  );
}
