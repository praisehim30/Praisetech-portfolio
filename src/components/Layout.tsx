import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useStore } from '../lib/store';

export default function Layout() {
  const { settings, demoMode } = useStore();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="shell">
      {demoMode && (
        <div className="demo-bar">
          Demo mode — content and orders are saved in this browser only. Connect Supabase
          (see README) for the real backend that receives customer orders.
        </div>
      )}
      <header className="header">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">P</span>
          <span>{settings.name}<small>{settings.role}</small></span>
        </Link>
        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
        <nav className={'nav' + (open ? ' open' : '')}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/work" onClick={close}>Work</NavLink>
          <NavLink to="/services" onClick={close}>Services</NavLink>
          <NavLink to="/pricing" onClick={close}>Pricing</NavLink>
          <NavLink to="/blog" onClick={close}>Blog</NavLink>
          <NavLink to="/admin" onClick={close}>Sign in</NavLink>
          <Link to="/order" className="btn small" onClick={close}>Order a project</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="brand light"><span className="brand-mark">P</span><span>{settings.name}</span></div>
            <p>{settings.headline}. Business websites, e-commerce and blogs — plus data analysis and brand design.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/work">My work</Link>
            <Link to="/services">Services</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/order">Order a project</Link>
          </div>
          <div>
            <h4>Connect</h4>
            <a href={settings.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={settings.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={settings.tiktok} target="_blank" rel="noreferrer">TikTok @praisetechhub</a>
            <a href={settings.substack} target="_blank" rel="noreferrer">Substack</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
            {settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
            <span>{settings.location}</span>
          </div>
        </div>
        <div className="footer-base">
          © {new Date().getFullYear()} {settings.name}. Demo projects are labelled demo;
          prices are starting prices — final quote after your brief.
        </div>
      </footer>
      <a
        className="wa-float"
        href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent('Hello Praisetech, I saw your portfolio and I want a website.')}`}
        target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>
    </div>
  );
}
