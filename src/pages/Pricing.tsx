import { useStore } from '../lib/store';
import { PackageCard, SectionHead, WhatsAppButton } from '../components/bits';

export default function Pricing() {
  const { packages } = useStore();
  const websites = packages.filter((p) => p.service === 'Website Design');
  const others = packages.filter((p) => p.service !== 'Website Design');
  return (
    <>
      <section className="section">
        <SectionHead kicker="Pricing" title="Website packages"
          sub="Starting prices in naira. Your final quote is confirmed after your brief, before any payment. Domain and hosting are not included — your domain stays registered in your name, and hosting can start free." />
        <div className="grid-3">{websites.map((p) => <PackageCard key={p.id} pkg={p} />)}</div>
      </section>
      <section className="section alt">
        <SectionHead kicker="Also available" title="Data analysis & design pricing" />
        <div className="grid-2">{others.map((p) => <PackageCard key={p.id} pkg={p} />)}</div>
        <p className="center note">
          Not sure which package fits? <WhatsAppButton label="Ask me on WhatsApp" />
        </p>
      </section>
    </>
  );
}
