import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { SectionHead, WhatsAppButton } from '../components/bits';

const steps = [
  ['1. Brief', 'You order or message me with what your business does and what the website must achieve.'],
  ['2. Quote', 'I confirm scope, price and timeline in writing before any payment.'],
  ['3. Design & build', 'I design around your brand and build the full site — pages, ordering/booking, backend.'],
  ['4. Your review', 'You test the real site, request changes, and approve before launch.'],
  ['5. Launch & handover', 'Domain connected, owner login handed over, and I show you how to update content yourself.'],
];

export default function Services() {
  const { services, tools } = useStore();
  return (
    <>
      <section className="section">
        <SectionHead kicker="Services" title="What I can build for you"
          sub="Website design is my major focus. Data analysis and graphic design support the same goal: a business that looks established and makes decisions with evidence." />
        <div className="grid-3">
          {services.map((s, i) => (
            <article key={s.id} className={'card service-card' + (i === 0 ? ' lead' : '')}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <ul className="features">
                {s.items.split('\n').filter(Boolean).map((it) => <li key={it}>{it}</li>)}
              </ul>
              <Link className="btn small" to={`/order?service=${encodeURIComponent(s.title)}`}>
                Order this service
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section alt">
        <SectionHead kicker="Tools" title="Tools behind my work" />
        <div className="tools wide">
          {tools.map((t) => (
            <div key={t.id} className="tool">
              <div className="row-between"><span>{t.name}</span><span>{t.level}%</span></div>
              <div className="bar"><i style={{ width: t.level + '%' }} /></div>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHead kicker="Process" title="How a project runs" />
        <div className="steps">
          {steps.map(([t, d]) => (
            <div key={t} className="card step"><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <div className="center cta-row">
          <Link className="btn" to="/pricing">See pricing</Link>
          <WhatsAppButton />
        </div>
      </section>
    </>
  );
}
