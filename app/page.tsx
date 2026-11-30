import Header from './components/Header';

// The header prints the current month, which is evaluated at render time — without
// this the build-time value would be frozen into the static HTML until the next deploy.
export const revalidate = 3600;

export default function Home() {
  return (
    <main className="wrap">
      <Header />
      <div className="column">
        <section className="block">
          <div className="block-head">
            <span className="block-name">About</span>
            <span className="rule" />
          </div>
          <div className="prose">
            <p>Founder and investor based in NYC.</p>
            <p>I co-founded Alcove, where we&apos;re building market infrastructure for the global energy transition. Before that I was at XYZ Venture Capital, where I went from Analyst to Entrepreneur in Residence, and at Endeavor, working on entrepreneur selection and growth.</p>
            <p>I studied Economics with Honors at Harvard, with a secondary in the History of Art and Architecture, and led the College Impact Investing Group. Outside of work I spend my time with art history, Martin Buber, and Tokio, my Bengal cat.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
