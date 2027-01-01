import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { PackageCard, PostCard, ProjectCard, SectionHead, WhatsAppButton } from '../components/bits';

const faqs = [
  ['How long does a website take?',
   'A starter business website typically takes 1–2 weeks once I have your content (text, photos, logo). Bigger stores and custom features take longer — I confirm the timeline in your quote before we start.'],
  ['Can I update the website myself?',
   'Yes. Business and e-commerce packages include an owner backend: you sign in with your own username and password and update prices, products, photos and blog posts yourself.'],
  ['Do you also handle domain and hosting?',
   'Yes, I can guide you. You own your domain name (registered in your name), and hosting can start free — you only pay for the domain each year until the business outgrows free hosting.'],
  ['How do I pay?',
   'We agree the scope and price first, then payment is staged: a deposit to start, and the balance when the site is ready to go live. Prices on this page are starting prices; your final quote depends on your brief.'],
  ['I only need data analysis or a logo. Can you help?',
   'Yes — data analysis (cleaning, reports, Power BI dashboards) and brand/graphic design are separate services with their own starting prices on the Pricing page.'],
];

export default function Home() {
  const { settings, projects, packages, services, tools, posts, testimonials } = useStore();
  const [openFaq, setOpenFaq] = useState(0);
  const featured = projects.filter((p) => p.featured);
  const websitePkgs = packages.filter((p) => p.service === 'Website Design');
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <div className="kicker">Hello, I'm {settings.name} 👋</div>
          <h1>{settings.headline}</h1>
          <p className="hero-role">{settings.role} — {settings.location}</p>
          <p>{settings.intro}</p>
          <div className="hero-ctas">
            <Link className="btn" to="/work">View my work</Link>
            <Link className="btn ghost" to="/order">Order a project</Link>
            <WhatsAppButton />
          </div>
          <div className="hero-stats">
            <div><strong>{projects.length}</strong><span>projects showcased</span></div>
            <div><strong>3</strong><span>skills, one focus: websites</span></div>
            <div><strong>Live</strong><span>demos you can test</span></div>
          </div>
        </div>
        <div className="hero-photo">
          <img src={settings.photo_url} alt={settings.name} />
          <div className="hero-badge">Websites • Data • Design</div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array(2).fill(['Business Websites', 'E-commerce', 'CMS & Blogs', 'AI Chatbots', 'Data Analysis', 'Brand Design']).flat()
            .map((s, i) => <span key={i}>{s} ✦</span>)}
        </div>
      </div>

      <section className="section">
        <SectionHead kicker="Services I provide" title="Website design first, data & design when you need them"
          sub="My major focus this year is website design. Data analysis and graphic design stay in the toolbox for clients who need the full package." />
        <div className="grid-3">
          {services.map((s, i) => (
            <article key={s.id} className={'card service-card' + (i === 0 ? ' lead' : '')}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
              <ul className="features">
                {s.items.split('\n').filter(Boolean).map((it) => <li key={it}>{it}</li>)}
              </ul>
              <Link className="btn small ghost" to="/services">See service</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section alt">
        <SectionHead kicker="My latest projects" title="Demo websites you can open and test"
          sub="Real builds, not screenshots of promises. Live demos open in a new tab; the rest you can request a walkthrough of." />
        <div className="grid-3">
          {featured.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
        <div className="center"><Link className="btn" to="/work">See all work</Link></div>
      </section>

      <section className="section about-band">
        <div className="about-grid">
          <img src={settings.photo_url} alt={settings.name} className="about-photo" />
          <div>
            <div className="kicker light">About me</div>
            <h2>One person, full build — design, code, backend, launch</h2>
            <p>
              I build complete websites end to end: the design your customers see, the
              ordering or booking system behind it, and the owner backend that lets you
              run it yourself. I work with Laravel, React and TypeScript, and I model
              every design on how established businesses in your category actually look —
              so your site reads professional, never generic.
            </p>
            <div className="tools">
              {tools.map((t) => (
                <div key={t.id} className="tool">
                  <div className="row-between"><span>{t.name}</span><span>{t.level}%</span></div>
                  <div className="bar"><i style={{ width: t.level + '%' }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="My pricing" title="Clear starting prices, final quote after your brief"
          sub="Domain and hosting are not included — I will guide you to register your domain in your own name and start on free hosting." />
        <div className="grid-3">
          {websitePkgs.map((p) => <PackageCard key={p.id} pkg={p} />)}
        </div>
        <div className="center"><Link className="btn ghost" to="/pricing">Data & design pricing</Link></div>
      </section>

      {testimonials.length > 0 && (
        <section className="section alt">
          <SectionHead kicker="Testimonials" title="What clients say" />
          <div className="grid-3">
            {testimonials.map((t) => (
              <blockquote key={t.id} className="card quote">
                <p>“{t.quote}”</p>
                <footer><strong>{t.name}</strong><span>{t.role}</span></footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <SectionHead kicker="Blog" title="Latest articles" />
        <div className="grid-3">
          {posts.slice(0, 3).map((p) => <PostCard key={p.id} post={p} />)}
        </div>
        <div className="center"><Link className="btn ghost" to="/blog">Read the blog</Link></div>
      </section>

      <section className="section faq-band">
        <SectionHead kicker="FAQ" title="Questions clients ask me" />
        <div className="faqs">
          {faqs.map(([q, a], i) => (
            <div key={q} className={'faq' + (openFaq === i ? ' open' : '')}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {q}<span>{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <p>{a}</p>}
            </div>
          ))}
        </div>
        <div className="center cta-row">
          <Link className="btn" to="/order">Start your project</Link>
          <WhatsAppButton label={`WhatsApp ${settings.phone}`} />
        </div>
      </section>
    </>
  );
}
